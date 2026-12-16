/* Resumen del trabajo de una sesión de campo (sesiones.js, PLAN DIARIO de ORGANIZACIÓN SEMANAL).
   window.sesResumen(fechaISO, hora, miGrupo) -> HTML (vacío si la sesión no tiene datos). Lo usan la web y la app. */
(()=>{
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st=document.createElement('style');
st.textContent=`.sr{margin-top:10px;padding:12px;border-radius:14px;background:rgba(61,111,224,.07);border:1px solid rgba(61,111,224,.18)}
.sr-c{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.sr-c span{font-size:12px;font-weight:600;padding:4px 9px;border-radius:999px;background:rgba(61,111,224,.14);color:inherit;white-space:nowrap}
.sr-c .k{background:linear-gradient(135deg,#0d2a6b,#1f4fb0);color:#fff}
.sr-e{font-size:13px;opacity:.85;margin-bottom:10px;line-height:1.4}
.sr-h{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin-bottom:6px}
.sr-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px}
.sr-t{border-radius:10px;padding:6px 4px;text-align:center;background:rgba(127,127,127,.08);border:1px solid rgba(127,127,127,.16)}
.sr-t small{display:block;font-size:10px;font-weight:700;letter-spacing:.06em;opacity:.7}
.sr-t b{font-size:17px;font-variant-numeric:tabular-nums}.sr-t i{font-style:normal;font-size:11px;opacity:.7;margin-left:1px}
.sr-t em{display:block;font-style:normal;font-size:11px;font-weight:700;margin-top:2px;color:#1f4fb0;white-space:nowrap}
.sr-n{font-size:11px;opacity:.65;margin-top:8px;line-height:1.35}
.sr-t.me em{color:#fff}
.sr-t.me{background:linear-gradient(135deg,#8f1119,#d91f2a);border-color:transparent;color:#fff}.sr-t.me small,.sr-t.me i{opacity:.9}`;
document.head.appendChild(st);
const fm=n=>Number(n).toLocaleString('es-AR');
const pc=m=>{const r=window.SES_REF;return r&&r.dist?Math.round(m/r.dist*100):null};
window.sesResumen=function(f,h,mg){
 const L=(window.SESIONES||[]).filter(s=>s.f===f);if(!L.length)return'';
 const s=L.find(x=>x.h&&h&&x.h===h)||(L.length===1&&(!h||!L[0].h)?L[0]:null);if(!s)return'';
 const chips=[s.met&&`<span class="k">${e(s.met)}</span>`,s.vam!==''&&s.vam!=null&&`<span>${e(s.vam)}${typeof s.vam==='number'?'%':''} VAM</span>`,s.tt&&`<span>${e(s.tt)} de trabajo</span>`,s.dur&&`<span>${e(s.dur)} tiempo total</span>`].filter(Boolean).join('');
 const g=s.m.some(x=>x!=null)?`<div class="sr-h">Metros totales por grupo${pc(1)!=null?' · % del partido':''}${mg?' · el tuyo en rojo':''}</div><div class="sr-g">${s.g.map((n,i)=>{if(s.m[i]==null)return'';const p=pc(s.m[i]);return`<div class="sr-t${n===mg?' me':''}"><small>GRUPO ${n}</small><b>${fm(s.m[i])}</b><i>m</i>${p!=null?`<em>${p}% partido</em>`:''}</div>`}).join('')}</div>${pc(1)!=null?`<div class="sr-n">% del partido = metros de la sesión ÷ máximo de partido promedio del plantel (${fm(window.SES_REF.dist)} m, pestaña MÁXIMOS del GPS).</div>`:''}`:'';
 return`<div class="sr">${chips?`<div class="sr-c">${chips}</div>`:''}${s.est?`<div class="sr-e">${e(s.est)}</div>`:''}${g}</div>`;
};
})();
