function generateCert(){
  const canvas=document.getElementById('certCanvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  const addr=document.getElementById('certAddr').value||'0xDEMO';
  const w=canvas.width,h=canvas.height;
  ctx.fillStyle='#0B0B0F';ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#D4AF37';ctx.lineWidth=6;ctx.strokeRect(30,30,w-60,h-60);
  ctx.fillStyle='#D4AF37';ctx.font='bold 44px Georgia';ctx.textAlign='center';
  ctx.fillText('BIXBITE LEGACY — $BIX',w/2,120);
  ctx.fillStyle='#F5F5F7';ctx.font='22px Inter';
  ctx.fillText('RWA Certificate · Fixed Supply 10T',w/2,170);
  ctx.fillText('Red Beryl · Wah Wah Mountains, Utah, USA',w/2,210);
  ctx.font='18px monospace';ctx.fillStyle='#8A8A93';
  ctx.fillText('Wallet: '+addr,w/2,280);
  ctx.fillText('Issued: '+new Date().toISOString(),w/2,320);
  ctx.fillStyle='#C2183A';ctx.beginPath();ctx.arc(w/2,h-160,42,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#F5F5F7';ctx.font='bold 16px Inter';ctx.fillText('SEAL',w/2,h-155);
  const link=document.createElement('a');
  link.download='bix_certificate.png';
  link.href=canvas.toDataURL('image/png');
  link.click();
}
