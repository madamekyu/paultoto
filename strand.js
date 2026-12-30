// One strand of spaghetti runs out of the pot and ties the page together. Measured from the layout, so it stays in the gaps.
(()=>{
const page=document.getElementById('page'),NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');
svg.id='strand';svg.setAttribute('aria-hidden','true');page.append(svg);
const INK='#0b0b0b',SUN='#FFD25A',$=q=>page.querySelector(q);
const rnd=(i,s)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return (x-Math.floor(x))*2-1};
const noise=(d,s,seed)=>{const x=d/s,i=Math.floor(x),f=x-i,g=f*f*(3-2*f);return rnd(i,seed)*(1-g)+rnd(i+1,seed)*g};
const box=e=>{const a=e.getBoundingClientRect(),b=page.getBoundingClientRect(),l=a.left-b.left,t=a.top-b.top;return{l,t,r:l+a.width,b:t+a.height,x:l+a.width/2,y:t+a.height/2,w:a.width,h:a.height}};
// smooth curve through points (centripetal-ish Catmull-Rom), then even steps
const curve=P=>{const o=[];for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;for(let k=0;k<20;k++){const t=k/20,a=t*t,b=a*t;
 o.push([0,1].map(j=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*a+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*b)))}}o.push(P.at(-1).slice(0,2));
 const q=[o[0]];let c=0;const S=4;for(let i=1;i<o.length;i++){let [x,y]=o[i-1],[X,Y]=o[i],d=Math.hypot(X-x,Y-y);if(!d)continue;while(c+d>=S){const f=(S-c)/d;x+=(X-x)*f;y+=(Y-y)*f;q.push([x,y]);d=Math.hypot(X-x,Y-y);c=0;if(!d)break}c+=d}return q};
const rib=(Q,w,seed,col)=>{const n=Q.length,A=[],B=[];for(let i=0;i<n;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,d=i*4,h=w(i)/2*(1+.13*noise(d,55,seed)),e=.05*w(i);
 const cap=i==0||i==n-1?.55:1,u=(h+e*noise(d,8,seed+1))*cap,v=(h+e*noise(d,8,seed+2))*cap;A.push([Q[i][0]-dy/m*u,Q[i][1]+dx/m*u]);B.push([Q[i][0]+dy/m*v,Q[i][1]-dx/m*v])}
 const P=A.concat(B.reverse()),f=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),M=P.map((p,i)=>{const q=P[(i+1)%P.length];return[(p[0]+q[0])/2,(p[1]+q[1])/2]});
 return`<path fill="${col}" d="M${f(M.at(-1))}${P.map((p,i)=>`Q${f(p)} ${f(M[i])}`).join('')}Z"/>`};
let seed=0,W=11;
const noodle=(P,arrow,w0)=>{seed+=7;const s=seed,Q=curve(P).map((p,i)=>[Math.max(7,Math.min(page.clientWidth-7,p[0]+1.6*noise(i*4,60,s))),p[1]+1.6*noise(i*4,60,s+3)]),n=Q.length;
 const w=w0?i=>w0+(W-w0)*Math.min(1,i/(n*.6)):()=>W,L=[[Q,w]];
 if(arrow){const e=Q[n-1],a=Q[Math.max(0,n-5)],t=Math.atan2(e[1]-a[1],e[0]-a[0]),k=W*1.75;for(const d of[2.42,-2.36])L.push([curve([[e[0]+k*Math.cos(t+d),e[1]+k*Math.sin(t+d)],[e[0]+k*.45*Math.cos(t+d*1.03),e[1]+k*.45*Math.sin(t+d*1.03)],[e[0]+1.5*Math.cos(t),e[1]+1.5*Math.sin(t)]]),()=>W])}
 const line=Math.max(3.1,W*.3);
 return L.map(([q,v],i)=>rib(q,v,s+i,INK)).join('')+L.map(([q,v],i)=>rib(q,j=>v(j)-2*Math.min(line,v(j)*.27),s+i,SUN)).join('')};
const loop=(x,y,r,dir)=>[[x-dir*r*.2,y+r],[x+dir*r,y+r*.1],[x,y-r*.8],[x-dir*r,y+r*.05],[x+dir*r*.3,y+r*1.05]];
function draw(){
 const w=page.clientWidth,h=page.offsetHeight,phone=w<760;W=phone?10:12;seed=0;let o='';
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.setAttribute('width',w);svg.setAttribute('height',h);
 if(!$('#v-home').hidden){
  const K=box($('.kitchen')),u=K.w/1000,k=(x,y)=>[K.l+x*u,K.t+y*u],N=box($('.new .play')),C=[...page.querySelectorAll('.three .play')].map(box),G=box($('.btn.go')),P=box($('#paul img')),T=box($('#toto img')),Y=[...page.querySelectorAll('footer .row .btn')].map(box);
  const z=k(0,560)[1],gap=N.t-z;
  o+=noodle([k(478,305),k(467,278),k(445,279),k(440,309),k(438,346),k(417,360),k(386,364),k(373,393),k(381,443),k(346,490),k(352,540),[K.l+332*u,z+gap*.26],[(K.l+332*u+N.x)/2,z+gap*.44],[N.x+6,z+gap*.6],[N.x,N.t-5]],1,11.5*u);
  if(C[0].t>N.b-20){const g=C[0].t-N.b;o+=noodle([[N.x+46,N.b-24],[N.x+42,N.b+g*.16],[C[0].x+16,N.b+g*.3],[C[0].x+1,N.b+g*.52],[C[0].x,C[0].t-4]],1)}
  else o+=noodle([[N.x,N.b-24],[N.x+20,N.b+22],[N.x+130,N.b+30],[C[0].l-46,N.b+4],[C[0].l-34,C[0].y+34],[C[0].l-5,C[0].y+22]],1);
  const [a,b,c]=C,R=Math.min(c.r+26,w-10);
  o+=noodle([[a.r-24,a.y],[(a.r+b.l)/2,a.y+8],[b.l+24,b.y],[b.r-24,b.y],[(b.r+c.l)/2,b.y+8],[c.l+24,c.y],[c.r-24,c.y-8],[R-3,c.y+14],[R,c.b],[R-1,G.t-14],[R-34,G.y+2],[(G.r+R)/2-10,G.y+6],[G.r+6,G.y]],1);
  const K1=$('.shelf .book');
  if(K1){const A=box(K1),D=box(page.querySelector('#recipes .shelf-note')),y=A.t-G.b;
   o+=noodle([[G.l+16,G.y],[G.l-14,G.y+3],...loop((G.l+A.x)/2+6,G.y-4,phone?12:18,-1),[A.x+A.w*.3,G.b+y*.12],[A.x+A.w*.42,G.b+y*.5],[A.x+A.w*.34,A.t-(phone?20:26)],[A.x+A.w*.2,A.t+2]],1);
   const g=P.t-D.b,Y=P.t-Math.max(50,g*.42),M=(D.x+P.x)/2;o+=noodle([[D.x,D.b+7],[D.x-4,D.b+Math.min(24,g*.2)],[M+40,Y-2],...loop(M,Y-16,phone?14:18,-1),[M-38,Y+2],[P.x+12,P.t-28],[P.x,P.t-5]],1);
  }else{
  const m=(G.l+P.x)/2;
  o+=noodle([[G.l+16,G.y],[G.l-14,G.y+3],...loop(m+4,G.y-6,phone?13:18,-1),[P.x+8,G.y+20],[P.x,(G.b+P.t)/2+6],[P.x+(P.w*.04),P.t-5]],1);
  }
  const g=T.t-P.b;o+=noodle([[P.x,P.b+9],[P.x+30,P.b+Math.max(18,g*.55)],[w/2-34,P.b+g*.5+12],...loop(w/2,P.b+g*.5-8,phone?14:18,1),[w/2+44,P.b+g*.5+10],[T.x-34,T.t-34],[T.x-4,T.t-26],[T.x,T.t-5]],1);
  const I=Y.at(-1);o+=phone?noodle([[T.x,T.b+9],[T.x+20,T.b+34],[w-34,(T.b+I.y)/2],[w-40,I.y-22],[I.r+34,I.y+6],[I.r+6,I.y]],1):noodle([[T.x,T.b+9],[T.x+22,T.b+30],[I.x+22,(T.b+I.t)/2+6],[I.x,I.t-6]],1);
 }else{
  page.querySelectorAll('.grid').forEach(grid=>{if(grid.closest('details:not([open])'))return;
  const rows=[];grid.querySelectorAll('.card:not([hidden]) .play').forEach(e=>{if(!e.offsetParent)return;const b=box(e),r=rows.at(-1);r&&Math.abs(r[0].t-b.t)<30?r.push(b):rows.push([b])});
  const pts=[];rows.forEach((r,i)=>{const even=i%2==0,q=even?r:[...r].reverse();
   q.forEach((b,j)=>{const s=even?1:-1;if(i||j)pts.push([b.x-s*b.w*.4,b.y+(j%2?6:-2)]);pts.push([b.x+s*b.w*.4,b.y+(j%2?-2:6)])});
   if(rows[i+1]&&(even||1)){const x=even?Math.min(r.at(-1).r+(phone?6:24),w-9):Math.max(r[0].l-(phone?9:24),7),n=rows[i+1];pts.push([x,r[0].y+26],[x+(even?-2:2),(r[0].y+n[0].y)/2],[x,n[0].y-26])}});
  if(pts.length>1&&rows.flat().length>1)o+=noodle(pts,0);
  });
 }
 svg.innerHTML=o}
let id;const later=()=>{cancelAnimationFrame(id);id=requestAnimationFrame(draw)};
new ResizeObserver(later).observe(page);addEventListener('hashchange',later);page.addEventListener('click',later);document.fonts&&document.fonts.ready.then(later);later();
})();
