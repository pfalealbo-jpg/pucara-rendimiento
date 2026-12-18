/* Grupos de trabajo de resistencia (res.js, planilla PLANIFICACIÓN DE RESISTENCIA) en la sección Campo.
   Muestra solo: grupo, jugador, tiempo 1000 m y VFA de referencia del grupo (pedido del usuario). */
(()=>{
const R=window.RES,host=document.getElementById('s-campo');
if(!R||!R.grupos||!R.grupos.length||!host)return;
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f=(x,d)=>Number(x).toFixed(d).replace('.',',');
const mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const st=document.createElement('style');
st.textContent=`#resistencia .rg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin-top:16px}
.rg-c{border-radius:20px;overflow:hidden;background:var(--card2);border:1px solid var(--line);display:flex;flex-direction:column}
.rg-h{display:flex;align-items:center;gap:12px;padding:14px 16px;color:#fff;background:linear-gradient(135deg,var(--blue) 0%,var(--blue2) 100%)}
.rg-c:nth-child(even) .rg-h{background:linear-gradient(135deg,#8f1119 0%,var(--red) 100%)}
.rg-n{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:58px;height:52px;padding:0 10px;border-radius:14px;background:rgba(255,255,255,.16);font:800 26px/1 "Outfit",system-ui,sans-serif}
.rg-h .rg-n small{font:700 10px/1 "Inter",system-ui,sans-serif;letter-spacing:.1em;opacity:.85;margin-bottom:3px}
#resistencia .rg-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
.rg-pdf{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:9px 16px;font:600 14px/1 "Inter",system-ui,sans-serif;color:#fff;background:linear-gradient(135deg,var(--blue) 0%,var(--blue2) 100%);cursor:pointer;box-shadow:0 4px 14px rgba(13,42,107,.25)}
.rg-pdf:hover{filter:brightness(1.1)}.rg-pdf svg{width:16px;height:16px}
.rg-h small{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
.rg-h b{font:800 20px/1.1 "Outfit",system-ui,sans-serif}
.rg-h .rg-v{margin-left:auto;text-align:right}
.rg-h .rg-v b{font-size:24px}.rg-h .rg-v span{font-size:12px;opacity:.85;margin-left:2px}
.rg-l{list-style:none;margin:0;padding:6px 16px 10px}
.rg-l li{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);font-size:15px}
.rg-l li:last-child{border-bottom:0}
.rg-l a{color:inherit;text-decoration:none}.rg-l a:hover{text-decoration:underline}
.rg-l .t{font-variant-numeric:tabular-nums;font-weight:700;color:light-dark(#1f4fb0,#9fb8f0)}`;
document.head.appendChild(st);
const card=document.createElement('div');card.className='card';card.style.marginTop='16px';card.id='resistencia';
card.innerHTML=`<div class="rg-top"><div><h3>Grupos de trabajo de resistencia</h3>
<p class="sub">Según el test de 1000 m${R.test?' del '+e(R.test):''}. Cada grupo trabaja con su VFA de referencia.</p></div>
<button class="rg-pdf" type="button" onclick="resDescargar(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14"/></svg>Descargar PDF</button></div>
<div class="rg-grid">${R.grupos.map(g=>`<div class="rg-c"><div class="rg-h"><div class="rg-n"><small>GRUPO</small>${g.g}</div><div class="rg-v"><small>VFA ref.</small><b>${f(g.ref,2)}</b><span>m/s</span></div></div>
<ul class="rg-l">${R.jug.filter(j=>j.g===g.g).map(j=>`<li><span>${j.id!=null?`<a href="#jugador-${j.id}">${e(j.n)}</a>`:e(j.n)}</span><span class="t">${mmss(j.s)}</span></li>`).join('')}</ul></div>`).join('')}</div>
<p class="note" style="margin-top:12px">Tiempo del test de 1000 m al lado de cada jugador. Se actualiza sola desde la planilla de resistencia.</p>`;
host.appendChild(card);
})();
