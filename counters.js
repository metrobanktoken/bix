(function () {
  const START_KEY = 'dgr_counters_start';
  const now = Date.now();
  let start = parseInt(localStorage.getItem(START_KEY) || '0', 10);
  if (!start || isNaN(start)) { start = now; localStorage.setItem(START_KEY, String(start)); }

  const COUNTERS = [
    { id:'guests', label:'Гости', value:e=>Math.floor(e/500) },
    { id:'partners', label:'Новые партнёры', value:e=>Math.floor(e/60000) },
    { id:'b2b', label:'B2B торговля', value:e=>(e/500)*9.87654, format:v=>'€'+v.toLocaleString('en-US',{minimumFractionDigits:5,maximumFractionDigits:5}) },
    { id:'aviation', label:'Авиавзлёты', value:e=>(e/1000)*1.2, format:v=>v.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1}) },
    { id:'diamonds', label:'Продажа бриллиантов', value:e=>(e/1000)*3.1, format:v=>v.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1})+' карат' }
  ];

  function render(){
    const elapsed=Date.now()-start;
    const wrap=document.getElementById('dgr-counters');
    if(!wrap) return;
    COUNTERS.forEach(c=>{
      const el=wrap.querySelector('[data-counter="'+c.id+'"]');
      if(!el) return;
      const raw=c.value(elapsed);
      el.textContent=c.format?c.format(raw):Math.floor(raw).toLocaleString('en-US');
    });
  }

  function injectMarkup(){
    if(document.getElementById('dgr-counters')) return;
    const wrap=document.createElement('section');
    wrap.id='dgr-counters';
    wrap.innerHTML=COUNTERS.map(c=>`<div class="dgr-counter"><div class="val" data-counter="${c.id}">0</div><div class="lbl">${c.label}</div></div>`).join('');
    document.body.insertBefore(wrap, document.body.firstChild.nextSibling);
  }

  function boot(){ injectMarkup(); render(); setInterval(render,100); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
