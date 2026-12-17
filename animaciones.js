const q=s=>document.querySelector(s),cover=q('section'),letter=q('article'),btn=q('#open')
for(let j=0;j<28;j++){let p=document.createElement('i'),w=6+Math.random()*11;p.style.cssText='width:'+w+'px;height:'+w*.43+'px;left:'+Math.random()*100+'%;opacity:'+(Math.random()*.5+.27)+';animation-duration:'+(9+Math.random()*12)+'s;animation-delay:-'+Math.random()*22+'s';q('#garden').append(p)}
btn.onclick=()=>{
btn.disabled=true
const t=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1
cover.className='opening'
setTimeout(()=>cover.classList.add('fade'),1120*t)
setTimeout(()=>{cover.hidden=true;letter.hidden=false;scrollTo(0,0);q('h2').focus({preventScroll:true})},1510*t)}
q('#close').onclick=()=>{letter.hidden=true;cover.hidden=false;cover.className='';btn.disabled=false;scrollTo(0,0);btn.focus({preventScroll:true})}
