// Semana 3: story nova (1080x1920). Uso: node stat.cjs statics3.js
const br=()=>brand();
const shot=(src,x,y,w,h,pos='0 0',zoom=1)=>`<div class="shot" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><img src="${src}" style="width:${zoom*100}%;transform:translate(${pos})"></div>`;
const glow=(x,y,s)=>`<div class="glow" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px"></div>`;
const A={painel:'ASSET:d-painel.jpg'};
const OUT={
'u1':['st','navy',glow(100,700,1000)+br()+`<div class="hl" style="top:300px">Pergunta<br>rápida 👀</div><div class="hl s" style="top:560px">Duas mesas chamam<br>ao <span class="o">mesmo tempo</span>.</div><div class="sub" style="top:780px">Quem o garçom atende primeiro?</div>`+shot(A.painel,90,960,900,560,'-22%,-29%',1.9)+`<div class="sub c" style="top:1600px">A resposta sai hoje às 10h,<br>no Reel novo de <b style="color:#ffc04a">@acenai.br</b></div>`]};
document.body.innerHTML=Object.entries(OUT).map(([k,[c,bg,h]])=>`<div class="${c} bg-${bg}" id="${k}">${h}</div>`).join('');
