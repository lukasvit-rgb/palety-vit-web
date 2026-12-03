{ // blok: skript se při návratu na stránku spouští znovu
// našeptávač obcí a PSČ pro pole "Kde palety jsou" (data: GeoNames, CC BY 4.0), načítá se až při prvním kliknutí do pole
(function(){const inp=document.getElementById('f6');if(!inp)return;const list=document.getElementById('aclist'),hint=document.getElementById('achint'),fo=document.getElementById('f6o'),fd=document.getElementById('f6d');
let D=null,loading=null,items=[],sel=-1;const HOME=[49.367,16.431];
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const load=()=>loading||(loading=fetch('/palety-vit-web/vykup/data/obce.json').then(r=>r.json()).then(j=>{D=j;D.n=j.obce.map(o=>norm(o[0]));}).catch(()=>{loading=null}));
const km=o=>{const R=6371,p=Math.PI/180,a=Math.sin((o[3]-HOME[0])*p/2)**2+Math.cos(HOME[0]*p)*Math.cos(o[3]*p)*Math.sin((o[4]-HOME[1])*p/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(a)))};
const psc=p=>p.slice(0,3)+'\u00a0'+p.slice(3);
function close(){list.hidden=true;inp.setAttribute('aria-expanded','false');sel=-1}
function pick(o){inp.value=`${o[0]}, ${psc(o[1])}, okres ${D.okresy[o[2]]}`;fo.value=D.okresy[o[2]];const d=km(o);fd.value=d;hint.textContent=d<2?'To je hned u nás.':`Asi ${d} km od nás vzdušnou čarou.`;close()}
function show(){const q=inp.value.trim();fo.value='';fd.value='';hint.textContent='';if(!D||q.length<2){close();return}
 const dig=q.replace(/\s/g,''),isPsc=/^\d+$/.test(dig),nq=norm(q);let a=[],b=[];
 for(let i=0;i<D.obce.length&&a.length<40;i++){const o=D.obce[i];if(isPsc){if(o[1].startsWith(dig))a.push(o)}else if(D.n[i].startsWith(nq))a.push(o);else if(b.length<20&&D.n[i].includes(nq))b.push(o)}
 items=a.concat(b).sort((x,y)=>(isPsc?0:(norm(x[0])===nq?-1:0)-(norm(y[0])===nq?-1:0))||km(x)-km(y)).slice(0,8);
 if(!items.length){close();return}
 list.innerHTML=items.map((o,i)=>`<li role="option" id="ac${i}" data-i="${i}"><span><b>${o[0]}</b> · ${psc(o[1])} · okres ${D.okresy[o[2]]}</span><em>${km(o)} km</em></li>`).join('');list.hidden=false;inp.setAttribute('aria-expanded','true');sel=-1}
inp.addEventListener('focus',()=>load().then(show));
inp.addEventListener('input',()=>load().then(show));
inp.addEventListener('keydown',e=>{if(list.hidden)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;[...list.children].forEach((li,i)=>li.classList.toggle('on',i===sel));inp.setAttribute('aria-activedescendant','ac'+sel)}
 else if(e.key==='Enter'&&sel>=0){e.preventDefault();pick(items[sel])}else if(e.key==='Escape')close()});
list.addEventListener('mousedown',e=>{const li=e.target.closest('li');if(li){e.preventDefault();pick(items[+li.dataset.i])}});
inp.addEventListener('blur',()=>setTimeout(close,150));})();

}
