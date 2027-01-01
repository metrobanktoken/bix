(function(){
  const KEY='dgr_theme';
  const saved=localStorage.getItem(KEY)||'dark';
  document.documentElement.setAttribute('data-theme',saved);
  window.toggleTheme=function(){
    const cur=document.documentElement.getAttribute('data-theme');
    const next=cur==='dark'?'light':'dark';
    document.documentElement.setAttribute('data-theme',next);
    localStorage.setItem(KEY,next);
    const btn=document.getElementById('themeBtn');
    if(btn) btn.textContent=next==='dark'?'🌙':'☀️';
  };
  document.addEventListener('DOMContentLoaded',()=>{
    const btn=document.getElementById('themeBtn');
    if(btn) btn.textContent=document.documentElement.getAttribute('data-theme')==='dark'?'🌙':'☀️';
  });
})();
