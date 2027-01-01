/* ticker-bottom.js — bottom market ticker: metals, gems, bonds, top-10 stocks */
(function () {
  const ITEMS = [
    // Precious metals
    { label: 'GOLD', value: '$2,384.20', delta: '+0.42%', cls: 'up' },
    { label: 'SILVER', value: '$28.14', delta: '+0.31%', cls: 'up' },
    { label: 'PLATINUM', value: '$982.60', delta: '-0.18%', cls: 'down' },
    { label: 'PALLADIUM', value: '$1,045.30', delta: '+0.24%', cls: 'up' },
    { label: 'RHODIUM', value: '$4,750.00', delta: '-0.55%', cls: 'down' },
    { label: 'IRIDIUM', value: '$5,200.00', delta: '+0.10%', cls: 'up' },
    { label: 'OSMIUM', value: '$12,800.00', delta: '+0.05%', cls: 'up' },
    { label: 'RUTHENIUM', value: '$465.00', delta: '-0.22%', cls: 'down' },

    // Gemstones
    { label: 'RUBY', value: '$1.20M/ct', delta: '+0.00%', cls: 'flat' },
    { label: 'SAPPHIRE', value: '$285K/ct', delta: '+0.12%', cls: 'up' },
    { label: 'EMERALD', value: '$310K/ct', delta: '-0.08%', cls: 'down' },
    { label: 'DIAMOND', value: '$4,200/ct', delta: '+0.15%', cls: 'up' },
    { label: 'ALEXANDRITE', value: '$65K/ct', delta: '+0.20%', cls: 'up' },
    { label: 'PARAIBA', value: '$120K/ct', delta: '+0.35%', cls: 'up' },
    { label: 'TANZANITE', value: '$3,800/ct', delta: '+0.10%', cls: 'up' },
    { label: 'BIXBIT', value: '$2.1M/ct', delta: '+0.00%', cls: 'flat' },
    { label: 'BENITOITE', value: '$18K/ct', delta: '+0.05%', cls: 'up' },
    { label: 'LARIMAR', value: '$1,200/ct', delta: '-0.03%', cls: 'down' },

    // Bonds
    { label: 'US 10Y', value: '4.28%', delta: '+0.02', cls: 'up' },
    { label: 'US 30Y', value: '4.45%', delta: '+0.01', cls: 'up' },
    { label: 'DE 10Y', value: '2.52%', delta: '-0.01', cls: 'down' },
    { label: 'UK 10Y', value: '4.12%', delta: '+0.03', cls: 'up' },
    { label: 'JP 10Y', value: '1.05%', delta: '+0.00', cls: 'flat' },
    { label: 'SUKUK', value: '3.85%', delta: '+0.04', cls: 'up' },

    // Top-10 stocks
    { label: 'NVDA', value: '$132.45', delta: '+1.82%', cls: 'up' },
    { label: 'AAPL', value: '$228.10', delta: '+0.64%', cls: 'up' },
    { label: 'MSFT', value: '$425.30', delta: '+0.52%', cls: 'up' },
    { label: 'AMZN', value: '$186.20', delta: '-0.18%', cls: 'down' },
    { label: 'GOOGL', value: '$168.45', delta: '+0.33%', cls: 'up' },
    { label: 'META', value: '$512.70', delta: '+0.91%', cls: 'up' },
    { label: 'TSLA', value: '$248.90', delta: '-0.74%', cls: 'down' },
    { label: 'BRK.B', value: '$445.60', delta: '+0.12%', cls: 'up' },
    { label: 'AVGO', value: '$172.30', delta: '+1.05%', cls: 'up' },
    { label: 'JPM', value: '$212.40', delta: '+0.28%', cls: 'up' }
  ];

  function build() {
    const wrap = document.getElementById('dgr-bottom-ticker');
    if (!wrap) return;

    const html = ITEMS.map((i) => `
      <span class="bt-item">
        <b>${i.label}</b> ${i.value}
        <em class="${i.cls}">${i.delta}</em>
      </span>
    `).join('');

    const inner = document.createElement('div');
    inner.className = 'bt-track';
    inner.innerHTML = html + html;
    wrap.innerHTML = '';
    wrap.appendChild(inner);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
