/* counters.js — cross-page counters for Depleted Gems RWA */
(function () {
  const START_KEY = 'dgr_counters_start';
  const now = Date.now();
  let start = parseInt(localStorage.getItem(START_KEY) || '0', 10);
  if (!start || isNaN(start)) {
    start = now;
    localStorage.setItem(START_KEY, String(start));
  }

  // All labels in English. Values are functions of elapsed ms.
  const COUNTERS = [
    {
      id: 'guests',
      label: 'Guests',
      value: (e) => Math.floor(e / 500)
    },
    {
      id: 'partners',
      label: 'New Partners',
      value: (e) => Math.floor(e / 60000)
    },
    {
      id: 'b2b',
      label: '€BIX B2B TRADE',
      value: (e) => (e / 500) * 9.87654,
      format: (v) =>
        '€' +
        v.toLocaleString('en-US', {
          minimumFractionDigits: 5,
          maximumFractionDigits: 5
        })
    },
    {
      id: 'aviation',
      label: 'Aviation Takeoffs',
      value: (e) => (e / 1000) * 1.2,
      format: (v) =>
        v.toLocaleString('en-US', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        })
    },
    {
      id: 'diamonds',
      label: 'Diamond Sales',
      value: (e) => (e / 1000) * 3.1,
      format: (v) =>
        v.toLocaleString('en-US', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }) + ' ct'
    },
    {
      id: 'renewable',
      label: 'Renewable Generation',
      value: (e) => (e / 1000) * 1.23,
      format: (v) =>
        v.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) + ' billion kW'
    }
  ];

  function render() {
    const elapsed = Date.now() - start;
    const wrap = document.getElementById('dgr-counters');
    if (!wrap) return;

    COUNTERS.forEach((c) => {
      const el = wrap.querySelector('[data-counter="' + c.id + '"]');
      if (!el) return;
      const raw = c.value(elapsed);
      el.textContent = c.format ? c.format(raw) : Math.floor(raw).toLocaleString('en-US');
    });
  }

  function injectStyles() {
    if (document.getElementById('dgr-counters-style')) return;
    const style = document.createElement('style');
    style.id = 'dgr-counters-style';
    style.textContent = `
      #dgr-counters{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
        gap:10px;
        max-width:1200px;
        margin:0 auto;
        padding:14px 16px;
        border-top:1px solid var(--line,rgba(212,175,55,.25));
        border-bottom:1px solid var(--line,rgba(212,175,55,.25));
        background:var(--panel,#12121A);
        font-family:'Inter',system-ui,sans-serif;
      }
      #dgr-counters .dgr-counter{
        text-align:center;
        padding:8px 6px;
        border:1px solid var(--line,rgba(212,175,55,.18));
        border-radius:10px;
        background:rgba(255,255,255,.02);
      }
      #dgr-counters .dgr-counter .val{
        font-size:22px;
        font-weight:800;
        color:var(--gold,#D4AF37);
        font-variant-numeric:tabular-nums;
        letter-spacing:.3px;
      }
      #dgr-counters .dgr-counter .lbl{
        font-size:11px;
        text-transform:uppercase;
        letter-spacing:1px;
        color:var(--muted,#8A8A93);
        margin-top:4px;
      }
      @media(max-width:600px){
        #dgr-counters{grid-template-columns:repeat(2,1fr);gap:8px;padding:10px}
        #dgr-counters .dgr-counter .val{font-size:17px}
      }
    `;
    document.head.appendChild(style);
  }

  function injectMarkup() {
    if (document.getElementById('dgr-counters')) return;
    const wrap = document.createElement('section');
    wrap.id = 'dgr-counters';
    wrap.innerHTML = COUNTERS.map((c) => `
      <div class="dgr-counter">
        <div class="val" data-counter="${c.id}">0</div>
        <div class="lbl">${c.label}</div>
      </div>
    `).join('');

    const host = document.body;
    if (host) host.insertBefore(wrap, host.firstChild.nextSibling);
  }

  function boot() {
    injectStyles();
    injectMarkup();
    render();
    setInterval(render, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
