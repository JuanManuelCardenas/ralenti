// Cuadro de instrumentos. Lo fijo se dibuja una vez por coche; en cada fotograma, solo lo que se mueve.
// [esfera, números, aguja]
const ESFERAS={
 gt3:['#15181c','#fff','#ff5a36'],mustang:['#101c18','#b9f0d2','#ff7a2e'],hellcat:['#170d1f','#fff','#ff3d3d'],f812:['#a3121b','#fff','#ffd23f'],
 f458:['#f4c61a','#16130a','#c4140f'],lfa:['#17150e','#fff','#ffc845'],huracan:['#1a120c','#fff','#ff8a1f'],chiron:['#0c1a2e','#e9f3ff','#5cc0ff'],
 gtr:['#14171d','#ffd9a0','#ff5a36'],supra:['#13161a','#ffe9c9','#ff6a3d'],m3:['#101316','#fff','#ff6424'],rx7:['#1a0d12','#fff','#ff7a2e'],
 sti:['#0e1430','#fff','#ff3d5a'],s2000:['#191806','#ffcf5a','#ff8a1f'],beetle:['#ece6d3','#1c1b17','#b3201a'],leon:['#160c0c','#ff7466','#ff3b2f'],roadster:['#1a1109','#fff','#6fe0ff']
};
const ORDEN={2:[0,1],3:[0,2,1],4:[0,2,3,1],5:[0,3,1,4,2],6:[0,4,2,5,1,3],8:[0,5,2,7,4,1,6,3]};
const cv=$('cv'),g=cv.getContext('2d'),fijo=document.createElement('canvas'),PI=Math.PI,A0=PI*.78,A1=PI*2.22,B0=PI*.75,B1=PI*2.25;
let turn=0,antes=performance.now(),clave='',luz=0,soplo=0,gas=0,ge=0,ultimo=0;
const pol=(x,y,a,r)=>[x+Math.cos(a)*r,y+Math.sin(a)*r];
const arco=(c,x,y,r,a,b,w,col)=>{c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
const raya=(c,x,y,a,r0,r1,w,col)=>{c.beginPath();c.moveTo(...pol(x,y,a,r0));c.lineTo(...pol(x,y,a,r1));c.lineWidth=w;c.strokeStyle=col;c.stroke()};
const disco=(c,x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill()};
const texto=(c,t,x,y,px,col,peso=600)=>{c.font=`${peso} ${px}px Saira,sans-serif`;c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)};
const zonas=W=>({x:W/2,y:W*.445,R:W*.435,r:W*.128,xa:W*.135,xb:W*.865,yb:W*.865});

function bisel(c,x,y,R){
 disco(c,x,y+R*.03,R*1.015,'rgba(0,0,0,.28)');
 let m='#8b9097';
 if(c.createConicGradient){m=c.createConicGradient(-PI/2,x,y);[[0,'#f4f6f8'],[.12,'#8d939a'],[.25,'#4b5056'],[.38,'#aab0b6'],[.5,'#e2e5e8'],[.62,'#80868d'],[.75,'#3f444a'],[.88,'#b4bac0'],[1,'#f4f6f8']].forEach(s=>m.addColorStop(...s))}
 disco(c,x,y,R,m);disco(c,x,y,R*.962,'#050607');
}
function esfera(c,x,y,R,col){
 disco(c,x,y,R,col);
 const s=c.createRadialGradient(x,y-R*.25,R*.1,x,y,R);s.addColorStop(0,'rgba(255,255,255,.13)');s.addColorStop(.6,'rgba(255,255,255,0)');s.addColorStop(1,'rgba(0,0,0,.42)');disco(c,x,y,R,s);
}
function cubo(c,x,y,r){
 disco(c,x,y+r*.04,r*1.04,'rgba(0,0,0,.45)');
 const m=c.createLinearGradient(x,y-r,x,y+r);m.addColorStop(0,'#767c83');m.addColorStop(1,'#1f2226');disco(c,x,y,r,m);
 const f=c.createRadialGradient(x,y-r*.4,0,x,y,r);f.addColorStop(0,'#23272c');f.addColorStop(1,'#0a0b0d');disco(c,x,y,r*.965,f);
}
function pintaFijo(W,dpr,e){
 fijo.width=fijo.height=Math.round(W*dpr);const c=fijo.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
 const [cara,tinta]=ESFERAS[e.id],{x,y,R,r,xa,xb,yb}=zonas(W),max=e.dial*1000,ang=n=>mix(A0,A1,n/max),paso=e.dial>10?2:1;
 bisel(c,x,y,R);esfera(c,x,y,R*.945,cara);
 // Zona roja a rayas
 for(let a=ang(e.red);a<A1-.008;a+=.034)arco(c,x,y,R*.885,a,Math.min(A1,a+.021),R*.075,cara==='#a3121b'?'#ffd23f':'#e3241c');
 for(let n=0;n<=max;n+=100*paso){const mil=n%(1000*paso)===0,medio=n%(500*paso)===0,rojo=n>=e.red;
  raya(c,x,y,ang(n),R*(mil?.80:medio?.845:.885),R*.922,R*(mil?.016:medio?.009:.0045),tinta);
  if(mil)texto(c,n/1000,...pol(x,y,ang(n),R*.705),R*(e.dial>8?.115:.13),rojo&&cara!=='#a3121b'?'#ff5b4d':tinta,700)}
 cubo(c,x,y,R*.515);
 // Relojes pequeños
 const turbo=e.voz.turbo||e.voz.whine;
 for(const [cx,lado] of [[xa,0],[xb,1]]){
  bisel(c,cx,yb,r);esfera(c,cx,yb,r*.93,cara);
  for(let i=0;i<=20;i++){const a=mix(B0,B1,i/20);raya(c,cx,yb,a,r*(i%5?.79:.7),r*.88,r*(i%5?.012:.03),tinta)}
  const et=lado?(turbo?['0','1','2']:['-1','0','1']):['0','50','100'];
  et.forEach((t,i)=>texto(c,t,...pol(cx,yb,mix(B0,B1,i/2),r*.5),r*.19,tinta));
  texto(c,lado?(turbo?'bar':'g'):'% gas',cx,yb+r*.72,r*.19,tinta);
 }
}
function aguja(x,y,a,r0,r1,w,col){
 const p=(d,r)=>{const [px,py]=pol(x,y,a,r);return[px-Math.sin(a)*d,py+Math.cos(a)*d]};
 const forma=(k,dy)=>{g.beginPath();[[-w*k,r0],[-w*k*.35,r1],[w*k*.35,r1],[w*k,r0]].forEach((q,i)=>{const [px,py]=p(...q);g[i?'lineTo':'moveTo'](px,py+dy)});g.closePath()};
 forma(1.1,w*1.1);g.fillStyle='rgba(0,0,0,.35)';g.fill();
 g.globalAlpha=.22*luz;forma(3,0);g.fillStyle=col;g.fill();g.globalAlpha=1;
 forma(1,0);g.fillStyle=col;g.fill();
}
function motor(e,x,y,R,dt){
 const fires=VOICES[e.id].fire,borde='rgba(255,255,255,.6)';turn+=dt*drive.rpm/1800;
 const claro=e.id==='f458'||e.id==='beetle',tr=claro?'rgba(0,0,0,.6)':borde,on=claro?'#c4140f':'#ffc845';g.lineWidth=R*.009;g.strokeStyle=tr;
 if(!fires){for(let i=0;i<6;i++){const q=turn*2+i*PI/3;arco(g,x,y,R*.1,q,q+.7,R*.03,i%2?tr:ESFERAS[e.id][2])}return}
 const n=fires.length,tipo=e.tipo,uno=tipo==='linea'||tipo==='rotor',per=tipo==='rotor'?2:uno?n:n/2,seen=[0,0],s=R*(tipo==='rotor'?.24:per>6?.082:per>4?.1:.12),gap=uno?0:tipo==='boxer'?R*.08:R*.058;
 fires.forEach((f,i)=>{const k=(((turn-f[0])%1)+1)%1,lit=S.on?Math.max(0,1-k*n/2.2):0,col=tipo==='rotor'?i%2:uno?i:seen[f[1]]++,pos=ORDEN[per][col],lado=uno?0:f[1]?1:-1;
  const px=x+(pos-(per-1)/2)*s+lado*s*.18,py=y+lado*gap;g.beginPath();
  if(tipo==='rotor')for(let j=0;j<3;j++){const q=turn*4+pos*PI+j*2.0944;g[j?'lineTo':'moveTo'](px+Math.cos(q)*s*.4,py+Math.sin(q)*s*.4)}
  else tipo==='boxer'?g.rect(px-s*.38,py-s*.36,s*.76,s*.72):g.arc(px,py,s*.39,0,7);
  g.closePath();g.stroke();if(lit){g.globalAlpha=lit;g.fillStyle=on;g.fill();g.globalAlpha=1}});
}
function draw(now){
 requestAnimationFrame(draw);const dt=Math.min(.1,(now-antes)/1000);antes=now;
 const W=cv.clientWidth,dpr=Math.min(2,devicePixelRatio||1),e=drive.e,[,tinta,colAguja]=ESFERAS[e.id],{x,y,R,r,xa,xb,yb}=zonas(W);if(!W)return;
 const k=[W,dpr,e.id,document.fonts.status].join();
 if(k!==clave){clave=k;cv.width=cv.height=Math.round(W*dpr);pintaFijo(W,dpr,e)}
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.drawImage(fijo,0,0);g.setTransform(dpr,0,0,dpr,0,0);
 const suave=t=>1-Math.exp(-dt/t);
 luz+=((S.on?1:0)-luz)*suave(.18);
 // Al arrancar, barrido completo de agujas
 const t=S.on&&S.v<1.5?drive.run:9,barrido=t<1?Math.sin(PI*Math.min(1,t))**.8:0;
 const rn=drive.rpm/e.red,carga=S.on?drive.load:0;
 gas+=(carga-gas)*suave(.05);
 soplo+=(carga*Math.min(1,rn*1.9)-soplo)*suave(e.voz.whine?.08:.45);
 ge+=(clamp(S.a/9.81,-1,1)-ge)*suave(.15);
 const v=Math.max(drive.rpm/(e.dial*1000),barrido),a=mix(A0,A1,clamp(v,0,1));
 // Estela de luz tras la aguja
 if(luz>.02&&a>A0+.01)for(const [w,o] of [[.05,.14],[.026,.35],[.01,.95]]){g.globalAlpha=o*luz;arco(g,x,y,R*.936,A0,a,R*w,colAguja)}
 g.globalAlpha=1;
 motor(e,x,y+R*.745,R,dt);
 aguja(x,y,a,R*.5,R*.9,R*.019,colAguja);
 // Luces de cambio
 const N=13,sube=barrido||clamp((rn-.5)/.44,0,1),tope=rn>.94&&carga>.4&&e.kmh.length>1,destello=!tope||now%140<80;
 for(let i=0;i<N;i++){const [px,py]=pol(x,y,mix(PI*1.2,PI*1.8,i/(N-1)),R*.445),en=S.on&&destello&&sube>=(i+1)/N,col=tope?'#58a6ff':i<6?'#37e08a':i<10?'#ffd23f':'#ff4438';
  if(en){g.globalAlpha=.3;disco(g,px,py,R*.034,col);g.globalAlpha=1}disco(g,px,py,R*.0165,en?col:'#33383e')}
 // Centro
 const marcha=S.on&&S.v>1.5?String(drive.gear):'N',vel=Math.round(S.v);
 texto(g,vel,x,y-R*.075,R*.36,'#fff',400);texto(g,'km/h',x,y+R*.13,R*.075,'#a9b0b8',500);
 texto(g,marcha,x,y+R*.315,R*.2,S.on?colAguja==='#c4140f'||colAguja==='#b3201a'?'#ffc845':colAguja:'#6b727a',700);
 // Relojes pequeños
 const turbo=e.voz.turbo||e.voz.whine,der=barrido||(turbo?clamp(soplo*(e.voz.turbo?.62+.12*e.voz.turbo:.45),0,1):(ge+1)/2);
 for(const [cx,q] of [[xa,barrido||gas],[xb,der]]){aguja(cx,yb,mix(B0,B1,clamp(q,0,1)),-r*.16,r*.82,r*.045,colAguja);disco(g,cx,yb,r*.13,'#1a1d21');disco(g,cx,yb,r*.07,'#596067')}
 // Apagado: el cuadro se queda a oscuras
 if(luz<.98){g.globalAlpha=.42*(1-luz);disco(g,x,y,R*.945,'#000');disco(g,xa,yb,r*.93,'#000');disco(g,xb,yb,r*.93,'#000');g.globalAlpha=1}
 // Reflejo del cristal
 g.save();g.beginPath();g.arc(x,y,R*.945,0,7);g.clip();g.globalAlpha=.055;g.beginPath();g.ellipse(x-R*.15,y-R*.75,R*1.15,R*.62,-.25,0,7);g.fillStyle='#fff';g.fill();g.restore();
 if(now-ultimo>120){ultimo=now;$('speed').textContent=vel;$('gear').textContent=marcha;status()}
}
requestAnimationFrame(draw);
