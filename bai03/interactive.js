/* =========================================================
   interactive.js – Logic for the Interactive Lab
   ========================================================= */

// =====================================================
// SHARED HELPERS
// =====================================================
function debounce(fn, ms) {
  let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

// =====================================================
// TABS
// =====================================================
(function initTabs() {
  const btns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const target = btn.dataset.tab;
      const panel = document.getElementById('panel-' + target);
      if (panel) { panel.classList.add('active'); }
    });
  });
})();

// =====================================================
// PANEL 1 – CSS PLAYGROUND
// =====================================================
(function initPlayground() {
  const htmlEd  = document.getElementById('html-editor');
  const cssEd   = document.getElementById('css-editor');
  const frame   = document.getElementById('preview-frame');

  if (!htmlEd || !cssEd || !frame) return;

  const DEFAULT_HTML = htmlEd.value;
  const DEFAULT_CSS  = cssEd.value;

  function updatePreview() {
    const html = htmlEd.value;
    const css  = cssEd.value;
    const doc  = `<!DOCTYPE html><html><head>
      <meta charset="UTF-8">
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { display: flex; align-items: center; justify-content: center;
               min-height: 100vh; background: #0a0a1a; font-family: 'Outfit', sans-serif; padding: 20px; }
        ${css}
      </style>
    </head><body>${html}</body></html>`;
    const blob = new Blob([doc], { type: 'text/html' });
    const url  = URL.createObjectURL(blob);
    frame.src  = url;
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  const debouncedUpdate = debounce(updatePreview, 350);
  htmlEd.addEventListener('input', debouncedUpdate);
  cssEd.addEventListener('input', debouncedUpdate);

  document.getElementById('reset-html-btn').addEventListener('click', () => { htmlEd.value = DEFAULT_HTML; updatePreview(); });
  document.getElementById('reset-css-btn').addEventListener('click', () => { cssEd.value  = DEFAULT_CSS;  updatePreview(); });

  // Tab key support in textareas
  [htmlEd, cssEd].forEach(ta => {
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = ta.selectionStart, end = ta.selectionEnd;
        ta.value = ta.value.slice(0, start) + '  ' + ta.value.slice(end);
        ta.selectionStart = ta.selectionEnd = start + 2;
        debouncedUpdate();
      }
    });
  });

  // ---- Quick snippet buttons ----
  const snippets = {
    'snip-dark': {
      css: `.box {
  background: #111;
  padding: 32px;
  border-radius: 16px;
  text-align: center;
  font-family: 'Outfit', sans-serif;
  color: #e2e8f0;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 20px 60px rgba(0,0,0,0.6);
}
h2 { font-size: 26px; margin-bottom: 10px; color: #fff; }
.highlight {
  background: rgba(255,255,255,0.05);
  padding: 10px 16px;
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 14px;
  color: #94a3b8;
}
#cta {
  background: #fff;
  color: #111;
  border: none;
  padding: 10px 24px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: transform .2s;
}
#cta:hover { transform: translateY(-2px); }`
    },
    'snip-neon': {
      css: `.box {
  background: #0d0d0d;
  padding: 32px;
  border-radius: 16px;
  text-align: center;
  font-family: 'Outfit', sans-serif;
  color: #0ff;
  border: 1px solid #0ff;
  box-shadow: 0 0 20px #0ff, inset 0 0 20px rgba(0,255,255,0.05);
}
h2 {
  font-size: 28px;
  margin-bottom: 12px;
  text-shadow: 0 0 10px #0ff, 0 0 30px #0ff;
  animation: neonFlicker 2s infinite;
}
@keyframes neonFlicker {
  0%,100%{text-shadow:0 0 10px #0ff,0 0 30px #0ff;}
  50%{text-shadow:0 0 5px #0ff,0 0 15px #0ff;}
}
.highlight {
  background: rgba(0,255,255,0.08);
  padding: 10px;
  border-radius: 8px;
  margin-bottom: 14px;
  font-size: 14px;
  border: 1px solid rgba(0,255,255,0.3);
}
#cta {
  background: transparent;
  color: #0ff;
  border: 2px solid #0ff;
  padding: 10px 24px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 0 10px #0ff;
  transition: all .2s;
}
#cta:hover { background: #0ff; color: #000; }`
    },
    'snip-glass': {
      css: `body { background: linear-gradient(135deg,#667eea,#764ba2) !important; }
.box {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 36px;
  border-radius: 24px;
  text-align: center;
  font-family: 'Outfit', sans-serif;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.3);
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
h2 { font-size: 26px; margin-bottom: 10px; font-weight: 800; }
.highlight {
  background: rgba(255,255,255,0.15);
  padding: 10px 16px;
  border-radius: 10px;
  margin-bottom: 16px;
  font-size: 14px;
  backdrop-filter: blur(10px);
}
#cta {
  background: rgba(255,255,255,0.9);
  color: #764ba2;
  border: none;
  padding: 12px 28px;
  border-radius: 50px;
  font-weight: 700;
  cursor: pointer;
  transition: all .2s;
}
#cta:hover { transform: scale(1.05); background: #fff; }`
    },
    'snip-retro': {
      css: `@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
body { background: #000 !important; }
.box {
  background: #000;
  padding: 24px;
  font-family: 'Press Start 2P', monospace;
  color: #0f0;
  border: 4px solid #0f0;
  box-shadow: 4px 4px 0 #0f0;
  image-rendering: pixelated;
  max-width: 320px;
  text-align: left;
}
h2 { font-size: 14px; margin-bottom: 16px; color: #ff0; }
.highlight {
  background: #0f0;
  color: #000;
  padding: 8px;
  margin-bottom: 14px;
  font-size: 9px;
}
#cta {
  background: #f00;
  color: #fff;
  border: 3px solid #fff;
  padding: 8px 14px;
  font-family: 'Press Start 2P', monospace;
  font-size: 9px;
  cursor: pointer;
  box-shadow: 3px 3px 0 #fff;
}
#cta:hover { transform: translate(2px,2px); box-shadow: 1px 1px 0 #fff; }`
    },
    'snip-gradient': {
      css: `body { background: #000 !important; }
.box {
  background: linear-gradient(135deg,
    hsl(240,100%,60%) 0%, hsl(290,100%,60%) 25%,
    hsl(340,100%,60%) 50%, hsl(20,100%,60%) 75%,
    hsl(60,100%,60%) 100%);
  background-size: 200% 200%;
  animation: gradientShift 4s ease infinite;
  padding: 36px;
  border-radius: 20px;
  text-align: center;
  font-family: 'Outfit', sans-serif;
  color: #fff;
  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
}
@keyframes gradientShift {
  0%{background-position:0% 50%}
  50%{background-position:100% 50%}
  100%{background-position:0% 50%}
}
h2 {
  font-size: 28px;
  font-weight: 900;
  margin-bottom: 12px;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);
}
.highlight {
  background: rgba(255,255,255,0.25);
  padding: 10px 20px;
  border-radius: 50px;
  margin-bottom: 16px;
  font-size: 14px;
  backdrop-filter: blur(10px);
}
#cta {
  background: rgba(0,0,0,0.3);
  color: #fff;
  border: 2px solid rgba(255,255,255,0.6);
  padding: 12px 28px;
  border-radius: 50px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all .2s;
}
#cta:hover { background: rgba(0,0,0,0.5); transform: scale(1.05); }`
    }
  };

  Object.entries(snippets).forEach(([id, {css}]) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => { cssEd.value = css; updatePreview(); });
  });

  updatePreview();
})();

// =====================================================
// PANEL 2 – SPECIFICITY CALCULATOR
// =====================================================
(function initSpecificity() {
  function calcSpecificity(selector) {
    if (!selector || !selector.trim()) return { a: 0, b: 0, c: 0, tokens: [] };

    // Remove pseudo-elements ::before etc
    let s = selector.replace(/::/g, ' PSEUDOEL:');
    // Remove attribute selectors content
    s = s.replace(/\[([^\]]*)\]/g, ' ATTR ');
    // Split on combinators and spaces
    const parts = s.split(/[\s>+~]+/).filter(Boolean);

    let a = 0, b = 0, c = 0;
    const tokens = [];

    parts.forEach(part => {
      // Count IDs (#id)
      const ids = part.match(/#[a-zA-Z][\w-]*/g) || [];
      a += ids.length;
      ids.forEach(t => tokens.push({ text: t, type: 'id' }));

      // Count classes, attribute selectors, pseudo-classes (not pseudo-elements)
      let tempPart = part;
      ids.forEach(id => { tempPart = tempPart.replace(id, ''); });
      const classes = tempPart.match(/\.[a-zA-Z][\w-]*/g) || [];
      const pseudoCls = tempPart.match(/(?<!:):[a-zA-Z][\w-]*/g) || [];
      const attrs = tempPart.match(/ATTR/g) || [];
      b += classes.length + pseudoCls.length + attrs.length;
      classes.forEach(t => tokens.push({ text: t, type: 'class' }));
      pseudoCls.forEach(t => tokens.push({ text: t, type: 'class' }));
      attrs.forEach(() => tokens.push({ text: '[attr]', type: 'class' }));

      // Count elements (tag names) and pseudo-elements
      const noClsId = tempPart.replace(/\.[a-zA-Z][\w-]*/g, '').replace(/#[a-zA-Z][\w-]*/g, '').replace(/:[a-zA-Z][\w-]*/g,'').replace(/ATTR/g, '');
      const els = noClsId.match(/^[a-zA-Z][\w-]*|(?<=\s)[a-zA-Z][\w-]*/g) || [];
      const pseudoEls = tempPart.match(/PSEUDOEL:[a-zA-Z][\w-]*/g) || [];
      const filteredEls = els.filter(e => e !== '*' && e !== 'PSEUDOEL');
      c += filteredEls.length + pseudoEls.length;
      filteredEls.forEach(t => tokens.push({ text: t, type: 'element' }));
      pseudoEls.forEach(t => tokens.push({ text: '::' + t.replace('PSEUDOEL:', ''), type: 'element' }));

      // Universal selector counts 0
      if (part === '*' || part === 'PSEUDOEL:*') tokens.push({ text: '*', type: 'universal' });
    });

    return { a, b, c, tokens };
  }

  function renderScore(result) {
    const { a, b, c, tokens } = result;
    const aNum = document.getElementById('sc-a-num');
    const bNum = document.getElementById('sc-b-num');
    const cNum = document.getElementById('sc-c-num');
    const aBar = document.getElementById('sc-a-bar');
    const bBar = document.getElementById('sc-b-bar');
    const cBar = document.getElementById('sc-c-bar');
    const totalVal = document.getElementById('spec-total-val');
    const breakdownBody = document.getElementById('spec-breakdown-body');
    const strengthBar = document.getElementById('spec-strength-bar');
    const strengthLabel = document.getElementById('spec-strength-label');

    aNum.textContent = a;
    bNum.textContent = b;
    cNum.textContent = c;

    const maxV = Math.max(a, b, c, 1);
    aBar.style.height = Math.max(a / maxV * 100, a > 0 ? 10 : 0) + '%';
    bBar.style.height = Math.max(b / maxV * 100, b > 0 ? 10 : 0) + '%';
    cBar.style.height = Math.max(c / maxV * 100, c > 0 ? 10 : 0) + '%';

    totalVal.textContent = `(${a}, ${b}, ${c})`;

    // Strength score (normalize to 0–100 scale roughly)
    const score = a * 100 + b * 10 + c;
    const pct = Math.min(score * 2, 100);
    let strengthColor, label;
    if (score === 0)       { strengthColor = 'rgba(255,255,255,.12)'; label = '⭕ Không có (universal *)'; }
    else if (a > 0)        { strengthColor = 'linear-gradient(90deg,#ef4444,#f87171)'; label = '🔴 Rất mạnh (có ID)'; }
    else if (b >= 3)       { strengthColor = 'linear-gradient(90deg,#f59e0b,#fcd34d)'; label = '🟡 Mạnh (nhiều class)'; }
    else if (b > 0)        { strengthColor = 'linear-gradient(90deg,#2563eb,#60a5fa)'; label = '🔵 Trung bình (có class)'; }
    else if (c > 0)        { strengthColor = 'linear-gradient(90deg,#10b981,#34d399)'; label = '🟢 Yếu (chỉ element)'; }
    else                   { strengthColor = 'rgba(255,255,255,.12)'; label = '⭕ Không có'; }

    strengthBar.style.cssText = `width:${pct}%;height:8px;border-radius:50px;background:${strengthColor};display:block;transition:all .5s;`;
    strengthLabel.textContent = label;

    // Breakdown tokens
    if (tokens.length === 0 && score === 0) {
      breakdownBody.innerHTML = '<span style="color:var(--text-dim)">Selector này không đóng góp specificity nào.</span>';
    } else {
      const html = tokens.map(t => {
        const cls = t.type === 'id' ? 'id-t' : t.type === 'class' ? 'cls-t' : t.type === 'element' ? 'el-t' : 'univ-t';
        const label = t.type === 'id' ? 'ID +100' : t.type === 'class' ? 'Class +10' : t.type === 'element' ? 'Element +1' : 'Universal 0';
        return `<span class="spec-token ${cls}" title="${label}">${t.text}</span>`;
      }).join(' ');
      breakdownBody.innerHTML = html || '<span style="color:var(--text-dim)">Chờ bạn nhập selector…</span>';
    }
  }

  function calcAndRender() {
    const sel = document.getElementById('spec-input').value.trim();
    if (!sel) return;
    const result = calcSpecificity(sel);
    renderScore(result);
  }

  document.getElementById('spec-calc-btn').addEventListener('click', calcAndRender);
  document.getElementById('spec-input').addEventListener('keydown', e => { if (e.key === 'Enter') calcAndRender(); });
  document.getElementById('spec-input').addEventListener('input', debounce(calcAndRender, 300));

  // Quick chips
  document.querySelectorAll('.spec-ex-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.getElementById('spec-input').value = chip.dataset.sel;
      calcAndRender();
    });
  });

  // ---- Comparison ----
  function runComparison() {
    const selA = document.getElementById('cmp-a').value.trim();
    const selB = document.getElementById('cmp-b').value.trim();
    if (!selA || !selB) return;

    const rA = calcSpecificity(selA);
    const rB = calcSpecificity(selB);

    const scoreA = rA.a * 10000 + rA.b * 100 + rA.c;
    const scoreB = rB.a * 10000 + rB.b * 100 + rB.c;

    document.getElementById('cmp-a-score').textContent = `(${rA.a},${rA.b},${rA.c})`;
    document.getElementById('cmp-b-score').textContent = `(${rB.a},${rB.b},${rB.c})`;

    const box = document.getElementById('cmp-winner-box');
    box.className = 'cmp-winner-box';

    if (scoreA > scoreB) {
      box.classList.add('a-wins');
      box.textContent = `🏆 Selector A thắng! (${rA.a},${rA.b},${rA.c}) > (${rB.a},${rB.b},${rB.c})`;
    } else if (scoreB > scoreA) {
      box.classList.add('b-wins');
      box.textContent = `🏆 Selector B thắng! (${rB.a},${rB.b},${rB.c}) > (${rA.a},${rA.b},${rA.c})`;
    } else {
      box.classList.add('tie');
      box.textContent = `⚖️ Hòa nhau! Cả hai đều = (${rA.a},${rA.b},${rA.c}). Rule viết sau thắng.`;
    }

    // Visual bars
    const barsEl = document.getElementById('cmp-bars');
    barsEl.style.display = 'flex';
    const maxS = Math.max(scoreA, scoreB, 1);
    document.getElementById('cmp-bar-a').style.width = (scoreA / maxS * 100) + '%';
    document.getElementById('cmp-bar-b').style.width = (scoreB / maxS * 100) + '%';
    document.getElementById('cmp-val-a').textContent = `(${rA.a},${rA.b},${rA.c})`;
    document.getElementById('cmp-val-b').textContent = `(${rB.a},${rB.b},${rB.c})`;
  }

  document.getElementById('cmp-btn').addEventListener('click', runComparison);
  document.getElementById('cmp-a').addEventListener('keydown', e => { if (e.key === 'Enter') runComparison(); });
  document.getElementById('cmp-b').addEventListener('keydown', e => { if (e.key === 'Enter') runComparison(); });

  // Auto-run comparison on load
  setTimeout(runComparison, 300);
})();

// =====================================================
// PANEL 3 – CASCADE BATTLE
// =====================================================
(function initCascadeBattle() {
  const rulesList = document.getElementById('cb-rules-list');
  const addBtn    = document.getElementById('cb-add-btn');
  const target    = document.getElementById('cb-target');
  const winDetail = document.getElementById('cb-winner-detail');
  const cbtList   = document.getElementById('cbt-list');

  if (!rulesList) return;

  let rules = [];
  let ruleIdCounter = 0;

  const PRIORITY_WEIGHT = { browser: 0, internal: 1, inline: 2, important: 999 };

  function computeWinner() {
    if (rules.length === 0) {
      target.style.color = '';
      target.style.fontSize = '';
      winDetail.textContent = 'Chưa có rule nào…';
      cbtList.innerHTML = '';
      return;
    }

    // Sort: browser < internal < inline < !important, ties broken by order
    const sorted = [...rules].sort((a, b) => {
      const wa = PRIORITY_WEIGHT[a.type];
      const wb = PRIORITY_WEIGHT[b.type];
      if (wa !== wb) return wa - wb;
      return rules.indexOf(a) - rules.indexOf(b);
    });

    const winner = sorted[sorted.length - 1];

    // Apply winner's style
    target.style.color     = winner.color;
    target.style.fontSize  = winner.fontSize + 'px';

    // Mark each rule card
    document.querySelectorAll('.cb-rule-item').forEach(el => {
      el.classList.remove('winner', 'loser');
      const existingBadge = el.querySelector('.cb-winner-badge');
      if (existingBadge) existingBadge.remove();
    });
    const winnerEl = document.getElementById('cb-rule-' + winner.id);
    if (winnerEl) {
      winnerEl.classList.add('winner');
      const badge = document.createElement('div');
      badge.className = 'cb-winner-badge';
      badge.textContent = '🏆 THẮNG';
      winnerEl.appendChild(badge);
    }
    rules.filter(r => r.id !== winner.id).forEach(r => {
      const el = document.getElementById('cb-rule-' + r.id);
      if (el) el.classList.add('loser');
    });

    // Timeline
    cbtList.innerHTML = sorted.map((r, i) => {
      const isWinner = r.id === winner.id;
      const typeLabel = { browser: '🌐 Browser Default', internal: '📄 Internal', inline: '✏️ Inline', important: '⚠️ !important' }[r.type];
      return `<div class="cbt-item${isWinner ? ' winner' : ''}">
        <span class="cbt-dot"></span>
        <span>[${i + 1}] ${typeLabel} → color: ${r.color}, font: ${r.fontSize}px${r.type === 'important' ? ' !' : ''}</span>
        ${isWinner ? '<span style="margin-left:auto;font-size:11px;color:#10b981">✓ thắng</span>' : ''}
      </div>`;
    }).join('');

    winDetail.innerHTML = `${({ browser: '🌐 Browser Default', internal: '📄 Internal', inline: '✏️ Inline', important: '⚠️ !important' }[winner.type])} → <span style="color:${winner.color}">${winner.color}</span>, font-size: ${winner.fontSize}px`;
  }

  function addRule(opts = {}) {
    const id = ++ruleIdCounter;
    const rule = {
      id,
      type: opts.type || 'internal',
      color: opts.color || '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0'),
      fontSize: opts.fontSize || (16 + Math.floor(Math.random() * 16)),
    };
    rules.push(rule);

    const item = document.createElement('div');
    item.className = 'cb-rule-item';
    item.id = 'cb-rule-' + id;

    const typeLabel = r => ({ browser: 'Browser', internal: 'Internal', inline: 'Inline', important: '!important' }[r] || r);

    function buildHTML() {
      return `
        <div class="cb-rule-header">
          <span class="cb-rule-num">Rule #${ruleIdCounter}</span>
          <div class="cb-rule-type-sel">
            ${['browser','internal','inline','important'].map(t => `
              <button class="cb-type-btn${rule.type === t ? ' active-type' + (t==='important'?' important-type':'') : ''}"
                data-type="${t}">${typeLabel(t)}</button>`).join('')}
          </div>
          <button class="cb-delete-btn" data-id="${id}">×</button>
        </div>
        <div class="cb-rule-props">
          <div class="cb-prop-row">
            <span class="cb-prop-label">color:</span>
            <input type="color" class="cb-color-pick" value="${rule.color}" data-id="${id}" />
          </div>
          <div class="cb-prop-row">
            <span class="cb-prop-label">font-size:</span>
            <input type="number" class="cb-size-input" value="${rule.fontSize}" min="10" max="60" data-id="${id}" />
          </div>
        </div>`;
    }

    item.innerHTML = buildHTML();
    rulesList.appendChild(item);

    // Events
    item.querySelectorAll('.cb-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        rule.type = btn.dataset.type;
        item.querySelectorAll('.cb-type-btn').forEach(b => {
          b.classList.remove('active-type','important-type');
          if (b.dataset.type === rule.type) {
            b.classList.add('active-type');
            if (rule.type === 'important') b.classList.add('important-type');
          }
        });
        computeWinner();
      });
    });

    item.querySelector('.cb-color-pick').addEventListener('input', e => {
      rule.color = e.target.value;
      computeWinner();
    });

    item.querySelector('.cb-size-input').addEventListener('input', e => {
      rule.fontSize = parseInt(e.target.value) || 16;
      computeWinner();
    });

    item.querySelector('.cb-delete-btn').addEventListener('click', () => {
      rules = rules.filter(r => r.id !== id);
      item.remove();
      computeWinner();
    });

    computeWinner();
    rulesList.scrollTop = rulesList.scrollHeight;
  }

  addBtn.addEventListener('click', () => addRule());

  // Pre-populate with 3 starter rules
  addRule({ type: 'browser', color: '#cccccc', fontSize: 16 });
  addRule({ type: 'internal', color: '#3b82f6', fontSize: 20 });
  addRule({ type: 'inline', color: '#10b981', fontSize: 26 });
})();

// =====================================================
// PANEL 4 – INHERITANCE LAB
// =====================================================
(function initInheritanceLab() {
  const colorPick   = document.getElementById('ilab-color');
  const fontsizeR   = document.getElementById('ilab-fontsize');
  const lhR         = document.getElementById('ilab-lh');
  const bgPick      = document.getElementById('ilab-bg');
  const paddingR    = document.getElementById('ilab-padding');
  const radiusR     = document.getElementById('ilab-radius');

  if (!colorPick) return;

  const els = {
    colorVal:   document.getElementById('ilab-color-val'),
    fsVal:      document.getElementById('ilab-fontsize-val'),
    lhVal:      document.getElementById('ilab-lh-val'),
    bgVal:      document.getElementById('ilab-bg-val'),
    padVal:     document.getElementById('ilab-padding-val'),
    radVal:     document.getElementById('ilab-radius-val'),
    // DOM tree labels
    dpColor:    document.getElementById('dp-color'),
    dpFs:       document.getElementById('dp-fs'),
    dpLh:       document.getElementById('dp-lh'),
    dpBg:       document.getElementById('dp-bg'),
    dpPad:      document.getElementById('dp-pad'),
    dpRad:      document.getElementById('dp-rad'),
    // Live elements
    liveParent: document.getElementById('live-parent'),
    liveP:      document.getElementById('live-p'),
    liveSpan:   document.getElementById('live-span'),
    liveBtn:    document.getElementById('live-btn'),
    cssCode:    document.getElementById('ilab-css-code'),
  };

  function updateLab() {
    const color   = colorPick.value;
    const fs      = fontsizeR.value;
    const lhRaw   = lhR.value;
    const lh      = (lhRaw / 10).toFixed(1);
    const bg      = bgPick.value;
    const pad     = paddingR.value;
    const radius  = radiusR.value;

    // Update value displays
    els.colorVal.textContent = color;
    els.fsVal.textContent    = fs + 'px';
    els.lhVal.textContent    = lh;
    els.bgVal.textContent    = bg;
    els.padVal.textContent   = pad + 'px';
    els.radVal.textContent   = radius + 'px';

    // DOM tree values
    els.dpColor.textContent  = color;
    els.dpFs.textContent     = fs + 'px';
    els.dpLh.textContent     = lh;
    els.dpBg.textContent     = bg;
    els.dpPad.textContent    = pad + 'px';
    els.dpRad.textContent    = radius + 'px';

    // Children inherited value labels
    document.querySelectorAll('.inh-val[data-prop="color"]').forEach(el => {
      el.textContent = color + ' (↑ kế thừa)';
      el.style.color = color;
    });
    document.querySelectorAll('.inh-val[data-prop="fs"]').forEach(el => {
      el.textContent = fs + 'px (↑ kế thừa)';
    });

    // Live result
    els.liveParent.style.color        = color;
    els.liveParent.style.fontSize     = fs + 'px';
    els.liveParent.style.lineHeight   = lh;
    els.liveParent.style.background   = bg;
    els.liveParent.style.padding      = pad + 'px';
    els.liveParent.style.borderRadius = radius + 'px';

    // Button overrides color but inherits fontSize
    els.liveBtn.style.fontSize = ''; // let it inherit

    // Generated CSS preview
    els.cssCode.textContent =
`.parent {
  color: ${color};
  font-size: ${fs}px;
  line-height: ${lh};
  background: ${bg};       /* ❌ không kế thừa */
  padding: ${pad}px;        /* ❌ không kế thừa */
  border-radius: ${radius}px; /* ❌ không kế thừa */
}

/* Các con tự động kế thừa: */
/* ✅ color, font-size, line-height */
/* ❌ background, padding, border-radius → mặc định trình duyệt */`;
  }

  colorPick.addEventListener('input', updateLab);
  fontsizeR.addEventListener('input', updateLab);
  lhR.addEventListener('input', updateLab);
  bgPick.addEventListener('input', updateLab);
  paddingR.addEventListener('input', updateLab);
  radiusR.addEventListener('input', updateLab);

  updateLab();
})();
