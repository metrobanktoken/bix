(function(){
  const items=[
    '💎 $BIX $0.0101 · Fixed Supply 10T',
    '💎 $BENI · Benitoite Reserve · California',
    '💎 $ALEX · Alexandrite Ural · Russia',
    '💎 $LARI · Larimar Depleted · Dominican Republic',
    '💎 $PARA · Paraiba Legacy · Brazil',
    '💎 $TANZ · Tanzanite Limit · Tanzania',
    '⛓ Ethereum ↔ BSC ↔ Solana',
    '🌿 Green Energy · Carbon Credits · AI · Islamic Finance',
    '✉ blackrocktokens@gmail.com'
  ];
  function init(){
    const wrap=document.querySelector('.ticker');
    if(!wrap) return;
    const html=items.map(t=>`<span>${t}</span>`).join('');
    wrap.innerHTML=html+html;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
