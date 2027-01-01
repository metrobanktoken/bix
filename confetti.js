(function(){
  const canvas=document.getElementById('confetti');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  let W,H,parts=[];
  function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;}
  resize(); addEventListener('resize',resize);
  function burst(x,y){
    for(let i=0;i<80;i++){
      parts.push({x,y,vx:(Math.random()-.5)*8,vy:(Math.random()-.8)*10,g:.25+Math.random()*.2,size:3+Math.random()*4,color:['#D4AF37','#C2183A','#F5F5F7','#8A8A93'][Math.floor(Math.random()*4)],life:90+Math.random()*40});
    }
  }
  function loop(){
    ctx.clearRect(0,0,W,H);
    parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.life--;ctx.fillStyle=p.color;ctx.globalAlpha=Math.max(p.life/120,0);ctx.fillRect(p.x,p.y,p.size,p.size);});
    parts=parts.filter(p=>p.life>0&&p.y<H+20);ctx.globalAlpha=1;requestAnimationFrame(loop);
  }
  loop();
  const btn=document.getElementById('fireBtn');
  if(btn) btn.addEventListener('click',()=>{burst(W/2,H*.4);setTimeout(()=>burst(W*.3,H*.5),120);setTimeout(()=>burst(W*.7,H*.5),240);});
  setTimeout(()=>burst(W/2,H*.35),600);
})();
