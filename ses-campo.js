/* Resumen del trabajo de las sesiones de campo (sesiones.js: PLAN DIARIO de ORGANIZACIÓN SEMANAL + pestaña FARTLEK de PLANIFICACIÓN DE RESISTENCIA).
   window.sesResumen(fechaISO, hora, miGrupo) -> HTML de una sesión (vacío si no tiene datos).
   window.sesSemana(lunesISO, miGrupo) -> HTML del resumen de la semana: metros por grupo y actividad, total y % del partido.
   Si la sesión tiene GPS (s.gps: promedio real por grupo de los jugadores con GPS), lo muestra al lado de la planificación.
   Lo usan la web y la app. */
(()=>{
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Fartlek: un mismo azul, más oscuro cuanto más intenso. HIIT: rojo del club. */
const RC={'CAMINATA':'#6f90d6','TROTE':'#3c66c4','3/4 VELOCIDAD':'#1d3f94','VELOCIDAD':'#0b1d4f'};
const RN={'CAMINATA':'Caminata','TROTE':'Trote','3/4 VELOCIDAD':'3/4 velocidad','VELOCIDAD':'Velocidad'};
const HIIT='#c8102e',OTRO='#5b6472';
/* % del partido por puesto: cada línea contra su máximo de partido promedio (SES_REF.lin).
   Para volver a una sola referencia para todos, poner SES_POS=false. */
const SES_POS=true;
const LN={F:'1ª-2ª línea',M:'3ª y centros',B:'Backs'},LC={F:'1ª-2ª',M:'3ª-C',B:'Backs'};
const st=document.createElement('style');
st.textContent=`.sr{margin-top:10px;padding:12px;border-radius:14px;background:rgba(61,111,224,.07);border:1px solid rgba(61,111,224,.18)}
.sr-c{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.sr-c span{font-size:12px;font-weight:600;padding:4px 9px;border-radius:999px;background:rgba(61,111,224,.14);color:inherit;white-space:nowrap}
.sr-c .k{background:linear-gradient(135deg,#0d2a6b,#1f4fb0);color:#fff}
.sr-c .z{color:#fff}
.so{margin:6px 0 12px}.so ol{list-style:none;padding:0;margin:4px 0 8px;display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px}.so li{display:inline-flex;align-items:center;gap:6px}.so li i{width:12px;height:12px;border-radius:3px;display:inline-block}.so-t td small{display:block;opacity:.65;font-size:10.5px}.so-t tr.me td{color:#c8102e;font-weight:600}.sv ol{display:block}.sv li{display:flex;align-items:baseline;gap:6px;padding:3px 0;border-bottom:1px solid rgba(127,127,127,.12)}.sv li i{flex:none;transform:translateY(1px)}.sv li small{opacity:.65}.sv li{flex-wrap:wrap}.sv .vx{flex:1 1 240px;min-width:0}.sv ul.vu{margin:3px 0 0;padding-left:18px;list-style:disc}.sv ul.vu li{display:list-item;border:0;padding:1px 0}.sv .vt{flex:none;width:76px;font-size:10px;font-weight:700;letter-spacing:.04em;opacity:.7}.vp{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0}.vp span{padding:8px 12px;border-radius:10px;background:rgba(107,79,191,.1)}.vp span.me{outline:2px solid #d91f2a}.vp small{display:block;font-size:11px;opacity:.75}.vp b{font-size:18px}
.sr-e{font-size:15px;font-weight:700;line-height:1.4;margin:2px 0 12px;padding:9px 12px;border-radius:10px;background:rgba(13,42,107,.08);border-left:4px solid #d91f2a;color:inherit}.sr-e b{color:#d91f2a}
.sr-h{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin-bottom:6px}
.sr-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px}
.sr-t{border-radius:10px;padding:6px 4px;text-align:center;background:rgba(127,127,127,.08);border:1px solid rgba(127,127,127,.16)}
.sr-t small{display:block;font-size:10px;font-weight:700;letter-spacing:.06em;opacity:.7}
.sr-t b{font-size:17px;font-variant-numeric:tabular-nums}.sr-t i{font-style:normal;font-size:11px;opacity:.7;margin-left:1px}
.sr-t em{display:block;font-style:normal;font-size:11px;font-weight:700;margin-top:2px;color:#1f4fb0;white-space:nowrap}
.sr-t .mb{display:flex;height:5px;border-radius:3px;overflow:hidden;margin:4px 6px 0;gap:1px}
.sr-t span.pl,.sw-v span.pl{all:unset;display:block;line-height:1.35;white-space:nowrap;font-variant-numeric:tabular-nums}
.sr-t span.pl{font-size:10.5px;font-weight:600;color:#1f4fb0}.sr-t span.pl.my{font-weight:800;text-decoration:underline}.sr-t.me span.pl{color:#fff}
.sw-v span.pl{font-size:11px;opacity:.8}.sw-v span.pl.my{opacity:1;font-weight:800;color:#d91f2a}
.sr-n{font-size:11px;opacity:.65;margin-top:8px;line-height:1.35}
.sr-t.me em{color:#fff}
.sr-t span.gp{all:unset;display:block;margin-top:3px;font-size:11px;font-weight:700;line-height:1.3;color:#0f7a4a;white-space:nowrap;font-variant-numeric:tabular-nums}.sr-t span.gp small{display:block;font-size:10px;font-weight:600;opacity:.8;letter-spacing:0;white-space:normal}
.sr-t.me span.gp{color:#fff}.sr-g.gw{grid-template-columns:repeat(auto-fill,minmax(128px,1fr))}
.sr-t span.gl.gh{font-weight:500;opacity:.85;margin-bottom:2px}.sr-t span.gl{all:unset;display:block;font-size:10.5px;font-weight:600;line-height:1.35;white-space:nowrap;font-variant-numeric:tabular-nums}.sr-t.no b{opacity:.45}
.sr-c .gk{background:#0f7a4a;color:#fff}
.sw-g2{display:flex;margin-top:3px;font-variant-numeric:tabular-nums}.sw-g2>i{flex:none}.sw-g2 .b{flex:none;height:16px;border-radius:4px;background:#0f7a4a;color:#fff;font-size:10.5px;font-weight:700;display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden}
.sw-g2.t{margin-top:2px;font-size:11px;font-weight:600;color:#0f7a4a;white-space:normal;line-height:1.3}.sw-g2.t span{flex:1;min-width:0}.sw-v span.gv{all:unset;display:block;font-size:11px;font-weight:700;color:#0f7a4a;white-space:nowrap}
.gc{margin-top:4px}.gc-l{display:flex;flex-wrap:wrap;gap:14px;font-size:11.5px;margin:2px 0 8px}.gc-l i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.gc-r{display:grid;grid-template-columns:130px 1fr;gap:10px;align-items:center;margin:3px 0}
.gc-tp{color:#1f4fbf;font-weight:700}.gc-n{font-size:12px;font-weight:600;text-align:right;line-height:1.2}.gc-n small{display:block;font-weight:500;opacity:.65;font-size:10.5px}.gc-n.st,.gc-r.st .gc-n{color:#a15c00}.gc-n.me,.gc-r.me .gc-n{color:#d91f2a}
.gc-bw{display:flex;align-items:center;gap:6px;margin:2px 0;min-width:0}.gc-bw .gc-b{flex:none;margin:0}.gc-t{flex:1;min-width:0;font-size:11px;line-height:1.25;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.gc-b{height:12px;border-radius:0 4px 4px 0;margin:2px 0;position:relative}.gc-b span{position:absolute;left:calc(100% + 4px);top:-2px;font-size:11px;white-space:nowrap;font-variant-numeric:tabular-nums;z-index:2;background:var(--gc-bg,#eef3fd);padding:0 3px;border-radius:3px}
.gc-b span b{color:#0f7a4a}.gc-b span b.ov{color:#c8102e}
.gc-sep{border-top:1px solid rgba(127,127,127,.2);margin:8px 0}
.gc-pm{display:grid;grid-template-columns:130px repeat(3,1fr);gap:6px 10px;align-items:center}.gc-pm1{display:grid;grid-template-columns:110px 1fr;gap:6px 8px;align-items:center;margin-bottom:8px}
.gc-hd{font-size:11px;font-weight:700;opacity:.75;text-align:center}.gc-narrow .gc-hd{text-align:left;margin:6px 0 2px}
.gc-c{position:relative;min-height:18px}.gc-c .gc-b{height:13px}.gc-ref{position:absolute;top:-3px;bottom:-3px;border-left:2px dashed #c8102e;z-index:1}
.gc-x{font-style:normal}.gc-narrow{display:none}@media(max-width:760px){.gc-x{display:none}.gc-wide{display:none}.gc-narrow{display:block}.gc-r{grid-template-columns:100px 1fr}}
.sr-t.st{background:rgba(224,138,0,.08);border-color:rgba(224,138,0,.35)}.sr-t.st span.gp{white-space:normal}
.sr-t.me{background:linear-gradient(135deg,#8f1119,#d91f2a);border-color:transparent;color:#fff}.sr-t.me small,.sr-t.me i{opacity:.9}
.sa{padding:14px 16px;border-radius:16px;margin:14px 0}.sa-w{display:grid;grid-template-columns:84px 1fr 132px;align-items:center;gap:8px;padding:3px 0}.sa-w .sa-b{margin:2px 0}.sa-wl{font-size:12px;font-weight:600;line-height:1.15}.sa-wl small{display:block;font-weight:500;opacity:.65;font-size:10.5px}.sa-w.cur .sa-wl{color:#1f4fbf}.sa-g{display:grid;grid-template-columns:74px 1fr;align-items:center;gap:4px 8px;padding:10px 8px;border-top:2px solid rgba(13,42,107,.45)}.sa-g:nth-of-type(even){background:rgba(13,42,107,.04)}.sa-g:first-of-type{border-top:0}.sa-g.me .sa-n{color:#c8102e}.sa-n{font-weight:700;font-size:13px;line-height:1.15;grid-row:span 2}.sa-n small{display:block;font-weight:500;font-size:10.5px;opacity:.65}.sa-k{font-size:10.5px;opacity:.6;text-transform:uppercase;letter-spacing:.04em;margin-bottom:2px}.sa-b{display:flex;gap:2px;height:20px}.sa-b span{height:100%;color:#fff;font-size:10px;display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap}.sa-b span:first-child{border-radius:4px 0 0 4px}.sa-b span:last-child{border-radius:0 4px 4px 0}.sa-b span:only-child{border-radius:4px}.sa-h{height:12px}.sa-v{font-size:12px;line-height:1.2}.sa-tb{display:flex;align-items:center;gap:6px;margin:3px 0;cursor:default}.sa-tbb{height:12px;border-radius:4px;flex:none}.sa-tb em{font-style:normal;font-size:10.5px;font-weight:600;line-height:1.15;min-width:0;opacity:.85}.sa-w>div{min-width:0}.sa-tb.sa-gp{margin-top:7px}.sa-tb.sa-gp .sa-tbb{height:18px}.sa-tb:hover .sa-tbb{filter:brightness(1.15)}.sa-gj{margin-top:8px}.sa-gp span{font-weight:600}.sa-gt{color:#0f7a4a;font-weight:600;opacity:1!important}.sa-v small{display:block;opacity:.65;font-size:10.5px}@media(max-width:560px){.sa-tb{flex-wrap:wrap;gap:1px 6px}.sa-tb em{flex-basis:100%}.sa-g{grid-template-columns:1fr}.sa-n{grid-row:auto}.sa-w{grid-template-columns:62px 1fr 92px;gap:6px}.sa-v{font-size:11px}}
.sw{padding:14px 16px;border-radius:16px;margin-bottom:14px}
.sw h3{margin:0 0 2px}.sw .sw-s{font-size:13px;opacity:.7;margin:0 0 12px}
.sw-l{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;margin-bottom:12px}
.sw-l span{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}.sw-l i{width:12px;height:12px;border-radius:3px;display:inline-block;flex:none}
.sw-r{display:grid;grid-template-columns:30px 1fr 104px;align-items:center;gap:8px;margin:7px 0}
.sw-r>b{font-size:13px}.sw-r.me>b{color:#d91f2a}
.sw-tr{position:relative;height:26px}
.sw-bar{display:flex;height:100%;gap:2px}
.sw-bar span{height:100%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:10.5px;font-weight:700;font-variant-numeric:tabular-nums;overflow:hidden;white-space:nowrap}
.sw-bar span:first-child{border-radius:5px 0 0 5px}.sw-bar span:last-child{border-radius:0 5px 5px 0}.sw-bar span:only-child{border-radius:5px}
.sw-p{position:absolute;top:-4px;bottom:-4px;border-left:2px dashed rgba(127,127,127,.75)}
.sw-v{text-align:right;font-size:12px;line-height:1.15;font-variant-numeric:tabular-nums;white-space:nowrap}.sw-v b{font-size:14px}.sw-v small{display:block;opacity:.7}
.sw-x{position:relative;height:16px;margin:0 112px 0 38px;font-size:10.5px;opacity:.7}
.sw-x span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.sw details{margin-top:10px}.sw summary{cursor:pointer;font-size:13px;font-weight:600}
.sw-tb{overflow-x:auto;margin-top:8px}.sw-tb table{border-collapse:collapse;font-size:12px;width:100%;font-variant-numeric:tabular-nums}
.sw-tb th,.sw-tb td{padding:5px 6px;text-align:right;border-bottom:1px solid rgba(127,127,127,.18);white-space:nowrap}
.sw-tb th:first-child,.sw-tb td:first-child{text-align:left}.sw-tb tr.t td{font-weight:700}
.sw-gt{margin-top:14px}.sw-gt h4{margin:0 0 4px;font-size:14px;color:#0f7a4a}.sw-tb tr.g1 td{border-top:2px solid rgba(127,127,127,.3)}.sw-gt td b{color:#0f7a4a}.sw-gt th:nth-child(2),.sw-gt td:nth-child(2){text-align:left}
.sw-tb td i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:6px}`;
document.head.appendChild(st);
const fm=n=>Number(n).toLocaleString('es-AR');
const ref=()=>{const r=window.SES_REF;return r&&r.dist?r.dist:null};
const pc=m=>{const r=ref();return r?Math.round(m/r*100):null};
const linOf=ps=>{ps=String(ps||'').toUpperCase();if(!ps)return null;if(/PILAR|HOOKER|SEGUNDA|1°|2°/.test(ps))return'F';if(/ALA|OCTAVO|CENTRO|3°/.test(ps))return'M';return'B'};
const hrefL=k=>{const r=window.SES_REF;return r&&r.lin&&r.lin[k]&&r.lin[k].hsr?r.lin[k].hsr:null};
const srefL=k=>{const r=window.SES_REF;return r&&r.lin&&r.lin[k]&&r.lin[k].spr?r.lin[k].spr:null};
const lref=k=>{const r=window.SES_REF;return SES_POS&&r&&r.lin&&r.lin[k]?r.lin[k].dist:null};
const byLine=()=>SES_POS&&window.SES_REF&&window.SES_REF.lin&&Object.keys(window.SES_REF.lin).length;
/* línea de un jugador (id de datos.js) y líneas presentes en cada grupo de resistencia (res.js) */
window.sesLinea=id=>{const P=window.DB&&DB.players&&DB.players.find(x=>String(x.id)===String(id));return P?linOf(P.pos):null};
const glines=g=>{const J=(window.RES&&RES.jug)||[];const s=new Set(J.filter(j=>j.g===g).map(j=>sesLinea(j.id)).filter(Boolean));return'FMB'.split('').filter(k=>s.has(k)&&lref(k))};
/* HTML con el % por línea para un grupo; ml = línea del jugador (app) */
const plines=(m,g,ml,cls)=>{if(!byLine())return null;let ks=glines(g);if(ml&&lref(ml)&&!ks.includes(ml))ks=[...ks,ml];if(!ks.length)return null;
 return ks.map(k=>`<span class="pl${k===ml?' my':''}">${k===ml?'Vos · ':''}${LC[k]} ${Math.round(m/lref(k)*100)}%</span>`).join('')};
const refTxt=()=>byLine()?'máximo de partido promedio de cada puesto ('+'FMB'.split('').filter(lref).map(k=>LN[k]+' '+fm(lref(k))+' m'+(hrefL(k)?' / HSR '+fm(hrefL(k))+' m':'')).join(' · ')+', pestaña MÁXIMOS del GPS)':`máximo de partido promedio del plantel (${fm(ref())} m, pestaña MÁXIMOS del GPS)`;
const isHiit=s=>/HIIT/i.test(s.met||'');
const dm=f=>{const d=new Date(f+'T00:00');return d.getDate()+'/'+(d.getMonth()+1)};
const DS=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const dname=f=>DS[new Date(f+'T00:00').getDay()];
const pv=p=>p.lo!=null?` ${p.lo}–${p.hi}% VFA`:'';
const w1=s=>String(s||'').split(/[\s(]/)[0];
/* Busca la sesión de esa fecha y hora; si la fila de la planilla no tiene hora, la empareja por el nombre (ej. "Resistencia: Fartlek"). */
function find(f,h,tt){
 const L=(window.SESIONES||[]).filter(s=>s.f===f);if(!L.length)return null;
 const byH=L.find(x=>x.h&&h&&x.h===h);if(byH)return byH;
 const d=new Date(f+'T00:00'),WS=window.SEMANAS||[window.SEMANA].filter(Boolean),W=WS.find(w=>{const k=(d-new Date(w.lunes+'T00:00'))/864e5;return k>=0&&k<7})||window.SEMANA,lun=W&&new Date(W.lunes+'T00:00');
 const di=lun?Math.round((d-lun)/864e5):-1,cs=W?(W.campo||[]).filter(c=>c.d===di):[];
 const c=tt?{t:tt}:cs.find(x=>x.h===h),t=c?String(c.t||'').toUpperCase():'';
 const sinH=L.filter(x=>!x.h);
 if(t){const k=sinH.find(x=>w1(x.met)&&t.includes(w1(x.met).toUpperCase()));if(k)return k;}
 return L.length===1&&(!h||!L[0].h)&&cs.length<=1?L[0]:null;
}

/* Orden de cada repetición del fartlek (columna ORDEN de la pestaña FARTLEK) y velocidad de cada grupo en cada tramo (VFA del grupo × % del ritmo). */
const n2=x=>x.toFixed(2).replace('.',',');
function ordH(s,mg){
 if(!s.p||!s.ord||!s.ord.length)return'';
 const P=s.ord.map(k=>s.p.find(p=>p.k===k)).filter(p=>p&&p.seg);if(!P.length)return'';
 const st=P.map((p,i)=>`<li><i style="background:${RC[p.k]||OTRO}"></i><b>${i+1}.</b> ${tfm(p.seg)} ${e((RN[p.k]||p.k).toLowerCase())}${pv(p)}</li>`).join('');
 const RG=(window.RES&&RES.grupos)||[];
 const rows=s.g.map(g=>{const G=RG.find(x=>x.g===g);if(!G)return'';return`<tr${g===mg?' class="me"':''}><td>G${g}</td>${P.map(p=>p.lo!=null?`<td>${n2(G.ref*p.lo/100)}–${n2(G.ref*p.hi/100)} m/s<small>${Math.round(G.ref*(p.lo+p.hi)/200*p.seg)} m</small></td>`:'<td>–</td>').join('')}</tr>`}).join('');
 return`<div class="so"><div class="sr-h">Orden de cada repetición</div><ol>${st}</ol>${rows?`<div class="sw-tb"><table class="so-t"><thead><tr><th>Grupo</th>${P.map((p,i)=>`<th>${i+1}. ${e(RN[p.k]||p.k)} ${tfm(p.seg)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><div class="sr-n">Velocidad de cada tramo según la VFA del grupo y, debajo, los metros aproximados de ese tramo en una repetición.</div>`:''}</div>`;
}
/* Velocidad / ACC / COD (pestaña VELOCIDAD): ejercicios en orden y metros por puesto. */
function velH(s,ml){
 if(!s.ex||!s.ex.length)return'';
 const TC={'ACTIVACIÓN':'#9aa3ad','ACC':'#e08a00','COD':'#c8432a','VELOCIDAD':'#6b4fbf'};
 const dd=(x)=>x.dF===x.dO?`${x.r}`:`${x.r}`;
 const it=s.ex.map((x,i)=>{const rr=[x.rep>1?x.rep+' reps':'',x.ld>1?'de cada lado':'',x.ser>1?x.ser+' series':''].filter(Boolean).join(' ');const mm=x.mF===x.mO?`${fm(x.mF)} m`:`1ª+2ª ${fm(x.mF)} m · resto ${fm(x.mO)} m`;
  return`<li><i style="background:${TC[x.tp]||OTRO}"></i><b>${i+1}.</b> <span class="vt">${e(x.tp)}</span><span class="vx">${String(x.r).includes(' · ')?`${e(x.n)}: <small>(${mm})</small><ul class="vu">${String(x.r).split(' · ').map(t=>`<li>${e(t)}</li>`).join('')}${x.rep>1?`<li>${x.rep} repeticiones${x.ld>1?' de cada lado':''}${x.ser>1?' × '+x.ser+' series':''}</li>`:''}</ul>`:`${e(x.n)}: ${e(dd(x))}${rr?` · ${e(rr)}`:''}${x.i?` · ${e(x.i)}`:''} <small>(${mm})</small>`}</span></li>`}).join('');
 const v=s.vl||{},L=[['F','1ª y 2ª líneas'],['M','3ª línea, centros y backs']];
 const pz=`<div class="vp">${L.map(([k,n])=>`<span class="${ml&&(ml===k||(k==='M'&&ml==='B'))?'me':''}"><small>${n}</small><b>${fm(v[k]||0)} m</b></span>`).join('')}</div>`;
 return`<div class="so sv"><div class="sr-h">Ejercicios, en orden</div><ol>${it}</ol>${pz}<div class="sr-n">Metros = distancia por repetición × reps × lados × series. Va por puesto, no por grupo de resistencia; en los gráficos, cada grupo lleva el promedio según el puesto de sus jugadores. El HSR no se estima: sale del GPS.</div></div>`;
}
const tfm=t=>{const m=Math.floor(t/60),x=t%60;return m?`${m}'${x?String(x).padStart(2,'0')+'"':''}`:`${x}"`};
window.sesResumen=function(f,h,mg,ml,tt){
 const s=find(f,h,tt);if(!s)return'';
 const zz=(s.p||[]).map(p=>`<span class="z" style="background:${RC[p.k]||OTRO}">${e(RN[p.k]||p.k)}${e(pv(p))}</span>`).join('');
 const chips=[s.met&&`<span class="k">${e(s.met)}</span>`,s.gps&&`<span class="gk">Medido con GPS · ${s.gps.n} jug.</span>`,s.vam!==''&&s.vam!=null&&`<span>${e(s.vam)}${typeof s.vam==='number'?'%':''} VFA</span>`,zz,s.tt&&`<span>${e(s.tt)} de trabajo</span>`,s.dur&&`<span>${e(s.dur)} tiempo total</span>`].filter(Boolean).join('');
 const mb=i=>s.p?`<div class="mb">${s.p.map(p=>`<span style="flex:${p.m[i]||0};background:${RC[p.k]||OTRO}"></span>`).join('')}</div>`:'';
 const G=s.gps,gd=i=>G&&G.d&&G.d[i]!=null?G.d[i]:null,plan=s.m.some(x=>x!=null);
 /* GPS real del grupo: total y % de la planificación, y por puesto (metros y % del partido de ese puesto) */
 const gpl=i=>{const L=G.pl&&G.pl[i]||{};return'FMB'.split('').filter(k=>L[k]).map(k=>{const[m,n]=L[k],r=lref(k);const h=L[k][2],rh=hrefL(k);return`<span class="gl">${LC[k]}${n>1?` (${n})`:''} ${fm(m)} m${r?` · ${Math.round(m/r*100)}%`:''}</span>${h!=null?`<span class="gl gh">HSR ${fm(h)} m${rh?` · ${Math.round(h/rh*100)}%`:''}</span>`:''}`}).join('')};
 const gl=i=>{const d=gd(i);if(d==null)return'';const hs=G.h&&G.h[i]&&!(G.pl&&G.pl[i]&&Object.keys(G.pl[i]).length)?`HSR ${fm(G.h[i])} m`:'';const k=G.k&&G.k[i]?`${G.k[i]} jug.${hs?' · ':''}`:'';
  return`<span class="gp">${plan&&s.m[i]?`GPS ${fm(d)} m · ${Math.round(d/s.m[i]*100)}% de la planificación`:'GPS por puesto'}${gpl(i)}<small>${k}${hs}</small></span>`};
 const tile=(n,i)=>{const pm=s.m[i],d=gd(i);if(pm==null&&d==null)return'';const v=pm!=null?pm:d;const p=pc(v),pl=plines(v,n,n===mg?ml:null);
  return`<div class="sr-t${n===mg?' me':''}"><small>GRUPO ${n}</small><b>${fm(v)}</b><i>m</i>${pm==null?'':pl!=null?pl:p!=null?`<em>${p}% partido</em>`:''}${pm!=null?mb(i):''}${gl(i)}</div>`};
 const st=x=>{const r=x.l&&lref(x.l),rh=x.l&&hrefL(x.l),rs=x.l&&srefL(x.l);return`<div class="sr-t st"><small>SIN TEST</small><b>${fm(x.d)}</b><i>m</i><span class="gp">${e(x.n)}${x.l?` · ${LC[x.l]}`:''}<span class="gl">${r?`${Math.round(x.d/r*100)}% del partido`:''}</span>${x.h!=null?`<span class="gl gh">HSR ${fm(x.h)} m${rh?` · ${Math.round(x.h/rh*100)}%`:''}</span>`:''}${x.s!=null?`<span class="gl gh">Sprint ${fm(x.s)} m${rs?` · ${Math.round(x.s/rs*100)}%`:''}</span>`:''}</span></div>`};
 const sg=G&&G.sg&&G.sg.length?`<div class="sr-n">GPS sin grupo (no hicieron el test de 1000 m): ${G.sg.map(x=>`${e(x.n)}${x.l?` (${LC[x.l]})`:''} ${fm(x.d)} m${x.l&&lref(x.l)?` (${Math.round(x.d/lref(x.l)*100)}%)`:''}, HSR ${fm(x.h)} m${x.l&&hrefL(x.l)?` (${Math.round(x.h/hrefL(x.l)*100)}%)`:''}`).join(' · ')}.</div>`:'';
 const gn=G?`<div class="sr-n">${plan?'GPS = metros reales (STATSports, incluye pausas) promedio de los jugadores del grupo con GPS y % de la planificación cumplido; debajo, por puesto: metros y HSR con su % del máximo de partido de ese puesto (entre paréntesis, cuántos jugadores).':'Sin metros planificados: valores reales del GPS (STATSports), promedio de los jugadores del grupo con GPS; por puesto, metros y HSR con su % del máximo de partido de ese puesto.'}</div>`:'';
 /* gráfico de barras (sesión con GPS): metros plan vs GPS por grupo + sin test; abajo % del máximo de partido del puesto (dist, HSR, sprint) */
 const gch=()=>{const G=s.gps||{},PC='#5b7fd1',GC='#0f7a4a',SC='#e08a00';
  const vals=[...s.m.filter(x=>x!=null),...s.g.map((_,i)=>gd(i)).filter(x=>x!=null),...(G.sg||[]).map(x=>x.d)];const mx=Math.max(...vals)*1.12;const W=v=>(v/mx*58).toFixed(2)+'%';
  const bar=(v,c,t)=>`<div class="gc-bw"><div class="gc-b" style="width:${W(v)};background:${c}"></div><span class="gc-t">${t}</span></div>`;
  let h=`<div class="gc-l">${plan?`<span><i style="background:${PC}"></i>Planificación</span>`:''}${s.gps?`<span><i style="background:${GC}"></i>GPS real</span>`:''}${G.sg&&G.sg.length?`<span><i style="background:${SC}"></i>GPS sin test</span>`:''}</div>`;
  s.g.forEach((g,i)=>{const pm=s.m[i],d=gd(i);if(pm==null&&d==null)return;const me=g===mg;
   h+=`<div class="gc-r${me?' me':''}"><div class="gc-n">Grupo ${g}${s.tp&&s.tp[i]?` · <span class="gc-tp">${s.tp[i]>=60?Math.floor(s.tp[i]/60)+"'"+(s.tp[i]%60?String(s.tp[i]%60).padStart(2,"0")+'"':""):s.tp[i]+'"'}</span>`:""}<small>${me?'tu grupo':''}${s.gps?`${me?' · ':''}${G.k&&G.k[i]?G.k[i]+' jug. con GPS':'sin GPS'}`:''}</small></div><div>${pm!=null?bar(pm,PC,fm(pm)+' m'+(byLine()?`<em class="gc-x">${glines(g).map(k=>` · ${LC[k]} ${Math.round(pm/lref(k)*100)}%`).join('')}</em>`:'')):''}${d!=null?bar(d,GC,`<b>${fm(d)} m${pm?` · ${Math.round(d/pm*100)}% de la planificación`:''}</b>`):''}</div></div>`});
  if(G.sg&&G.sg.length){h+='<div class="gc-sep"></div>';G.sg.forEach(x=>{h+=`<div class="gc-r st"><div class="gc-n">${e(x.n)}<small>sin test${x.l?' · '+LC[x.l]:''}</small></div><div>${bar(x.d,SC,fm(x.d)+' m')}</div></div>`})}
  const rows=[];(G.pl||[]).forEach((L,i)=>'FMB'.split('').forEach(k=>{if(L[k])rows.push({lab:`G${s.g[i]} · ${LC[k]}`,sub:`${L[k][1]} jug.`,k,v:[L[k][0],L[k][2],L[k][3]],me:s.g[i]===mg&&(!ml||ml===k)})}));
  (G.sg||[]).forEach(x=>{if(x.l)rows.push({lab:e(x.n),sub:`sin test · ${LC[x.l]}`,k:x.l,v:[x.d,x.h,x.s],st:1})});
  const rf=[lref,hrefL,srefL],nm=['Distancia','HSR','Sprint'];
  const pc=rows.map(r=>r.v.map((v,j)=>v!=null&&rf[j](r.k)?v/rf[j](r.k)*100:null));
  if(rows.length){const tp=[0,1,2].map(j=>Math.max(100,...pc.map(p=>p[j]||0))*1.75);
   const cell=(r,ri,j,f=1)=>{const p=pc[ri][j];if(p==null)return'<div class="gc-c"></div>';const T=tp[j]*f;return`<div class="gc-c"><div class="gc-ref" style="left:${(100/T*100).toFixed(2)}%"></div><div class="gc-b" style="width:${(p/T*100).toFixed(2)}%;background:${r.st?SC:GC}"><span>${fm(r.v[j])} m · <b class="${p>=100?'ov':''}">${Math.round(p)}%</b></span></div></div>`};
   const lab=r=>`<div class="gc-n${r.st?' st':''}${r.me?' me':''}">${r.lab}<small>${r.sub}</small></div>`;
   h+=`<div class="gc-sep"></div><div class="sr-h">% del máximo de partido de su puesto · línea roja = 100% (1 partido)</div>`;
   h+=`<div class="gc-pm gc-wide"><div></div>${nm.map(n=>`<div class="gc-hd">${n}</div>`).join('')}${rows.map((r,ri)=>lab(r)+[0,1,2].map(j=>cell(r,ri,j)).join('')).join('')}</div>`;
   h+=`<div class="gc-narrow">${nm.map((n,j)=>`<div class="gc-hd">${n}</div><div class="gc-pm1">${rows.map((r,ri)=>lab(r)+cell(r,ri,j,1.7)).join('')}</div>`).join('')}</div>`;}
  return`<div class="gc">${h}</div>`};
 const g=(plan||G)?`<div class="sr-h">${plan?'Metros por grupo (planificación)':'Metros por grupo (GPS)'}${G&&plan?' · GPS real':''}${ref()?' · % del partido':''}${mg?' · el tuyo en rojo':''}</div>${(G||plan)?gch():`<div class="sr-g">${s.g.map(tile).join('')}</div>`}${G?`<div class="sr-n">${plan?'GPS = metros reales (STATSports, incluye pausas), promedio de los jugadores del grupo con GPS.':'Sin metros planificados: valores reales del GPS (STATSports), promedio de los jugadores del grupo con GPS.'}</div>`:''}${G&&G.sg&&G.sg.length?'<div class="sr-n">Sin test = jugadores con GPS que no hicieron el test de 1000 m (sin grupo).</div>':''}${ref()?`<div class="sr-n">% del partido = metros de la sesión ÷ ${refTxt()}.</div>`:''}`:'';
 return`<div class="sr">${chips?`<div class="sr-c">${chips}</div>`:''}${s.est?`<div class="sr-e"><b>TRABAJO:</b> ${e(String(s.est).replace(/^TRABAJO:\s*/,''))}</div>`:''}${ordH(s,mg)}${velH(s,ml)}${g}</div>`;
};
window.sesSemana=function(lunes,mg,ml){
 if(!lunes)return'';
 const a=new Date(lunes+'T00:00'),b=new Date(a);b.setDate(a.getDate()+6);
 /* sesiones sin plan pero con GPS (ej. ACC + COD): metros = GPS del grupo o, si el grupo no tuvo GPS, promedio GPS de todos */
 const gpsM=s=>{const G=s.gps;if(!G)return null;let t=0,n=0;(G.d||[]).forEach((v,i)=>{if(v!=null){t+=v*(G.k[i]||1);n+=(G.k[i]||1)}});(G.sg||[]).forEach(x=>{t+=x.d;n++});if(!n)return null;const av=Math.round(t/n);return s.g.map((g,i)=>G.d&&G.d[i]!=null?G.d[i]:av)};
 const S=(window.SESIONES||[]).filter(s=>{const d=new Date(s.f+'T00:00');return d>=a&&d<=b&&s.m&&(s.m.some(x=>x)||s.gps)}).map(s=>s.m.some(x=>x)?s:Object.assign({},s,{m:gpsM(s),gm:1})).filter(s=>s.m).sort((x,y)=>(x.f+x.h).localeCompare(y.f+y.h)||(y.gm||0)-(x.gm||0));
 if(!S.length)return'';
 /* actividades (segmentos de la barra): HIIT u otro método = 1 segmento; fartlek = un segmento por ritmo */
 const acts=[];S.forEach(s=>{const lab=`${w1(s.met)} ${dname(s.f)} ${dm(s.f)}`;
  if(s.p)s.p.forEach(p=>acts.push({s,lab,n:`${RN[p.k]||p.k}${p.lo!=null?' '+p.lo+'–'+p.hi+'%':''}`,c:RC[p.k]||OTRO,m:p.m}));
  else if(s.gm)acts.push({s,lab:`${s.met} ${dname(s.f)} ${dm(s.f)}`,n:'velocidad (GPS real)',c:'#e08a00',m:s.m});
  else acts.push({s,lab,n:`${s.met}${typeof s.vam==='number'?' · '+s.vam+'% VFA':''}`,c:isHiit(s)?HIIT:OTRO,m:s.m});});
 const gs=[...new Set(S.flatMap(s=>s.g))].sort((x,y)=>x-y);
 const val=(ac,g)=>{const i=ac.s.g.indexOf(g);return i<0?0:(ac.m[i]||0)};
 const tot=gs.map(g=>acts.reduce((t,ac)=>t+val(ac,g),0));
 /* GPS real de la semana: suma de lo medido (promedio por grupo) en las sesiones con GPS, con o sin plan */
 const SG=(window.SESIONES||[]).filter(s=>{const d=new Date(s.f+'T00:00');return d>=a&&d<=b&&s.gps}).sort((x,y)=>(x.f+x.h).localeCompare(y.f+y.h));
 const gv=(s,g)=>{const i=s.g.indexOf(g);return i<0||!s.gps.d||s.gps.d[i]==null?null:s.gps.d[i]};
 const real=gs.map(g=>{const v=SG.map(s=>gv(s,g)).filter(x=>x!=null);return v.length?v.reduce((t,x)=>t+x,0):null});
 const R=ref(),mx=Math.max(...tot,...real.map(x=>x||0),R||0)*1.06,w=v=>v/mx*100;
 const leg=[];acts.forEach(ac=>{let L=leg.find(x=>x.k===ac.lab);if(!L)leg.push(L={k:ac.lab,it:[]});L.it.push(ac)});
 const legH=leg.map(L=>L.it.length===1?`<span><i style="background:${L.it[0].c}"></i>${e(L.k)} · ${e(L.it[0].n)}</span>`:`<span style="font-weight:600">${e(L.k)}:</span>${L.it.map(ac=>`<span><i style="background:${ac.c}"></i>${e(ac.n)}</span>`).join('')}`).join('');
 /* GPS real debajo de su actividad (ej. fartlek): barra verde con los metros, alineada donde empieza esa sesión, y debajo por puesto: metros y % del partido de ese puesto */
 const gbar=g=>SG.filter(s=>s.m&&s.m.some(x=>x)).map(s=>{const v=gv(s,g);if(v==null)return'';let off=0;for(const ac of acts){if(ac.s===s)break;off+=val(ac,g)}
  const L=s.gps.pl&&s.gps.pl[s.g.indexOf(g)]||{};const pt='FMB'.split('').filter(k=>L[k]).map(k=>`${LC[k]}${L[k][1]>1?` (${L[k][1]})`:''} ${fm(L[k][0])} m${lref(k)?` · ${Math.round(L[k][0]/lref(k)*100)}%`:''}`).join(' · ');
  return`<div class="sw-g2"><i style="width:${w(off)}%"></i><span class="b" style="width:${w(v)}%" title="GPS real ${e(w1(s.met))}: ${fm(v)} m">GPS ${fm(v)} m</span></div>${pt?`<div class="sw-g2 t"><i style="width:${w(off)}%"></i><span>${pt}</span></div>`:''}`}).join('');
 const rows=gs.map((g,gi)=>{const t=tot[gi];if(!t)return'';
  const segs=acts.map(ac=>{const v=val(ac,g);if(!v)return'';const pw=w(v);return`<span style="width:${pw}%;background:${ac.c}" title="${e(ac.lab+' · '+ac.n+': '+fm(v)+' m')}">${pw>=9?fm(v):''}</span>`}).join('');
  const p=pc(t),pl=plines(t,g,g===mg?ml:null);
  return`<div class="sw-r${g===mg?' me':''}"><b>G${g}</b><div><div class="sw-tr"><div class="sw-bar">${segs}</div>${R?`<div class="sw-p" style="left:${w(R)}%"></div>`:''}</div></div><div class="sw-v"><b>${fm(t)} m</b>${pl!=null?pl:p!=null?`<small>${p}% partido</small>`:''}</div></div>`}).join('');
 const step=mx>9000?3000:2000,tk=[];for(let v=0;v<=mx;v+=step)tk.push(v);
 const ax=`<div class="sw-x">${tk.map(v=>`<span style="left:${w(v)}%">${fm(v)}</span>`).join('')}</div>`;
 /* Planificación vs GPS: una tabla por sesión medida, una fila por grupo y puesto */
 const pc2=(a,b)=>a!=null&&b?Math.round(a/b*100)+'%':'–';
 const gtab=SG.map(s=>{const G=s.gps,rows=[],P=x=>'';s.g.forEach((g,i)=>{const L=G.pl&&G.pl[i]||{};'FMB'.split('').filter(k=>L[k]).forEach((k,j)=>{const[m,n,h,sp]=L[k];
   rows.push(`<tr${j===0?' class="g1"':''}><td>${j===0?'G'+g:''}</td><td>${LN[k]}</td><td>${n}</td>${P(`<td>${s.m[i]!=null?fm(s.m[i]):'–'}</td>`)}<td><b>${fm(m)}</b></td>${P(`<td>${pc2(m,s.m[i])}</td>`)}<td><b>${pc2(m,lref(k))}</b></td><td>${h!=null?fm(h):'–'}</td><td><b>${pc2(h,hrefL(k))}</b></td><td>${sp!=null?fm(sp):'–'}</td><td><b>${pc2(sp,srefL(k))}</b></td></tr>`)})});
  (G.sg||[]).forEach((x,j)=>rows.push(`<tr${j===0?' class="g1"':''}><td>${j===0?'Sin grupo':''}</td><td>${e(x.n)}${x.l?' · '+LC[x.l]:''}</td><td>1</td>${P('<td>–</td>')}<td><b>${fm(x.d)}</b></td>${P('<td>–</td>')}<td><b>${x.l?pc2(x.d,lref(x.l)):'–'}</b></td><td>${fm(x.h)}</td><td><b>${x.l?pc2(x.h,hrefL(x.l)):'–'}</b></td><td>${x.s!=null?fm(x.s):'–'}</td><td><b>${x.l&&x.s!=null?pc2(x.s,srefL(x.l)):'–'}</b></td></tr>`));
  return`<div class="sw-gt"><h4>GPS · ${e(s.met)} ${dname(s.f)} ${dm(s.f)}</h4><div class="sw-tb"><table><thead><tr><th>Grupo</th><th>Puesto</th><th>Jug.</th>${P('<th>Planificación (m)</th>')}<th>GPS (m)</th>${P('<th>% de la planificación</th>')}<th>% del partido</th><th>HSR (m)</th><th>% HSR del partido</th><th>Sprint (m)</th><th>% sprint del partido</th></tr></thead><tbody>${rows.join('')}</tbody></table></div></div>`}).join('')+(SG.length?`<p class="sw-s" style="margin-top:6px">GPS = metros reales (STATSports, promedio de los jugadores con GPS de ese grupo y puesto). % del partido = GPS ÷ máximo de partido promedio de ese puesto (${'FMB'.split('').filter(lref).map(k=>LN[k]+' '+fm(lref(k))+' m'+(hrefL(k)?', HSR '+fm(hrefL(k))+' m':'')+(srefL(k)?', sprint '+fm(srefL(k))+' m':'')).join(' · ')}).</p>`:'');
 const tb=`<div class="sw-tb"><table><thead><tr><th>Actividad</th>${gs.map(g=>`<th>G${g}</th>`).join('')}</tr></thead><tbody>${acts.map(ac=>`<tr><td><i style="background:${ac.c}"></i>${e(ac.lab)} · ${e(ac.n)}</td>${gs.map(g=>`<td>${fm(val(ac,g))}</td>`).join('')}</tr>`).join('')}<tr class="t"><td>Total semana</td>${tot.map(t=>`<td>${fm(t)}</td>`).join('')}</tr>${SG.length?SG.map(s=>`<tr><td><i style="background:#0f7a4a"></i>GPS · ${e(w1(s.met))} ${dname(s.f)} ${dm(s.f)}</td>${gs.map(g=>{const v=gv(s,g);return`<td>${v==null?'–':fm(v)}</td>`}).join('')}</tr>`).join('')+`<tr class="t"><td>Total medido con GPS</td>${real.map(v=>`<td>${v==null?'–':fm(v)}</td>`).join('')}</tr>`:''}${byLine()?'FMB'.split('').filter(lref).map(k=>`<tr class="t"><td>% partido · ${LN[k]}</td>${tot.map((t,gi)=>`<td>${glines(gs[gi]).includes(k)?Math.round(t/lref(k)*100)+'%':'–'}</td>`).join('')}</tr>`).join(''):R?`<tr class="t"><td>% del partido</td>${tot.map(t=>`<td>${pc(t)}%</td>`).join('')}</tr>`:''}</tbody></table></div>`;
 return`<div class="card sw"><h3>Resumen de la semana · metros de campo</h3><p class="sw-s">Volumen de cada actividad por grupo y total semanal${R?`. La línea punteada marca 1 partido (${fm(R)} m, máximo de partido promedio del plantel)${byLine()?'; el % de cada grupo se calcula contra el '+refTxt()+'. Un guion: no hay jugadores de ese puesto en el grupo':''}`:''}${SG.length?'. Debajo, las tablas GPS de cada sesión medida':''}${mg?'. Tu grupo en rojo':''}.</p>
 <div class="sw-l">${legH}${R?`<span><i style="background:none;border-left:2px dashed rgba(127,127,127,.75);border-radius:0;width:0"></i>1 partido</span>`:''}</div>${rows}${ax}
 ${gtab}<details><summary>Ver metros por actividad</summary>${tb}</details></div>`;
};

/* Acumulado semanal por grupo: metros planificados repartidos por intensidad (% VFA) y metros en HSR (velocidad >= 5,5 m/s = 19,8 km/h, con la VFA de referencia de cada grupo). Las sesiones sin plan con GPS (ACC + COD) suman sus metros y HSR reales. */
const ZN=[{k:'Baja',d:'< 70% VFA',c:'#f2c6ad',t:'#5a2a12'},{k:'Media',d:'70–100% VFA',c:'#e58a5c'},{k:'Alta',d:'100–120% VFA',c:'#c8432a'},{k:'Muy alta',d:'≥ 120% VFA',c:'#7e1a1a'},{k:'GPS',d:'sin plan, GPS real (ACC + COD)',c:'#e08a00'},{k:'Sin % VFA',d:'ritmo sin % en la planilla',c:'#9aa3ad'},{k:'Velocidad · ACC · COD',d:'según puesto',c:'#6b4fbf'}];
const zof=p=>p<70?0:p<100?1:p<120?2:3,HSR_V=5.5,GPC='#2e9e6a',GPH='#0f5a3a';
window.sesAcum=function(lunes,mg){
 const ALL=(window.SESIONES||[]).filter(s=>s.m&&(s.m.some(x=>x)||s.gps));
 if(!ALL.length)return'';
 const monOf=f=>{const d=new Date(f+'T00:00');d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
 const k2=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const WK=[...new Set(ALL.map(s=>k2(monOf(s.f))))].sort();
 const vfa=g=>{const G=window.RES&&RES.grupos.find(x=>x.g===g);return G?G.ref:null};
 const gs=[...new Set(ALL.flatMap(s=>s.g))].sort((x,y)=>x-y);
 const gpsH=(s,i)=>{const L=s.gps&&s.gps.pl&&s.gps.pl[i];if(!L)return null;let t=0,n=0;'FMB'.split('').forEach(k=>{if(L[k]&&L[k][2]!=null){t+=L[k][2]*L[k][1];n+=L[k][1]}});return n?t/n:null};
 const calc=wk=>{const a=new Date(wk+'T00:00'),b=new Date(a);b.setDate(a.getDate()+6);
  const S=ALL.filter(s=>{const d=new Date(s.f+'T00:00');return d>=a&&d<=b});
  const D={};gs.forEach(g=>D[g]={z:[0,0,0,0,0,0,0],h:0,gd:0,gh:0,gn:0});
  S.forEach(s=>{const plan=s.m.some(x=>x);
   s.g.forEach((g,i)=>{const R=D[g],v=vfa(g);if(!R)return;
    if(s.vz){R.z[6]+=s.m[i]||0}else if(plan){const ps=s.p?s.p.map(p=>({m:p.m[i]||0,pc:p.lo!=null?(p.lo+p.hi)/2:null})):[{m:s.m[i]||0,pc:typeof s.vam==='number'?s.vam:null}];
     ps.forEach(p=>{if(!p.m)return;const z=p.pc==null?5:zof(p.pc);R.z[z]+=p.m;if(p.pc!=null&&v&&v*p.pc/100>=HSR_V)R.h+=p.m})}
  })});
  const GW=(window.SES_GPSW||{})[wk]||[];gs.forEach(g=>{const L=GW.filter(x=>x.g===g);if(L.length){D[g].gd=Math.round(L.reduce((t,x)=>t+x.d,0)/L.length);D[g].gh=Math.round(L.reduce((t,x)=>t+x.h,0)/L.length);D[g].gn=L.length}});
  return D};
 const W=WK.map(wk=>({wk,D:calc(wk)}));
 const tot=(D,g)=>D[g].z.reduce((t,x)=>t+x,0);
 const mx=Math.max(...W.flatMap(x=>gs.map(g=>Math.max(tot(x.D,g),x.D[g].gd))))*1.04||1,w=x=>x/mx*100;
 const used=ZN.map((_,z)=>W.some(x=>gs.some(g=>x.D[g].z[z]))),hasG=W.some(x=>gs.some(g=>x.D[g].gd));
 const wl=wk=>{const a=new Date(wk+'T00:00'),b=new Date(a);b.setDate(a.getDate()+6);return`${a.getDate()}/${a.getMonth()+1}–${b.getDate()}/${b.getMonth()+1}`};
 const wn=wk=>WK.indexOf(wk)+1;
 const tb_=(x,c,t,cl='',ex='')=>`<div class="sa-tb${cl}" title="${e(t+(ex?' ('+ex+')':''))}"><span class="sa-tbb" style="width:${x?Math.max(w(x),.8):0}%;background:${c}"></span><em>${e(t)}</em></div>`;
 const rows=gs.map(g=>{const v=vfa(g);
  const ws=W.map(({wk,D})=>{const t=tot(D,g),R=D[g],h=Math.round(R.h);
   const segs=t?R.z.map((x,z)=>x?`<span style="width:${w(x)}%;background:${ZN[z].c}${ZN[z].t?';color:'+ZN[z].t:''}" title="${e(ZN[z].k+' ('+ZN[z].d+'): '+fm(x)+' m')}">${w(x)>=10?fm(x):''}</span>`:'').join(''):'<span style="width:100%;background:rgba(127,127,127,.12)"></span>';
   return`<div class="sa-w${wk===lunes?' cur':''}"><div class="sa-wl">Semana ${wn(wk)}<small>${wl(wk)}</small></div>
    <div><div class="sa-b">${segs}</div>${R.gd?`${tb_(R.gd,GPC,'GPS - METROS TOTALES: '+fm(R.gd)+' m',' sa-gp',`promedio de ${R.gn} jug. con GPS`)}${tb_(R.gh,GPH,'GPS - HSR: '+fm(R.gh)+' m')}`:''}</div>
    <div class="sa-v"><b>${fm(t)} m</b><small>Planificación</small>${R.gd?`<small class="sa-gt">GPS (n=${R.gn}): Total ${fm(R.gd)} m · HSR ${fm(R.gh)} m (${Math.round(R.gh/R.gd*100)}% del total)</small>`:''}</div></div>`}).join('');
  return`<div class="sa-g${g===mg?' me':''}"><div class="sa-n">Grupo ${g}${v?`<small>VFA ${v.toFixed(2).replace('.',',')} m/s</small>`:''}${g===mg?'<small>tu grupo</small>':''}</div><div>${ws}</div></div>`}).join('');
 const leg=ZN.map((z,i)=>used[i]?`<span><i style="background:${z.c}"></i>${e(z.k)} · ${e(z.d)}</span>`:'').join('')+(hasG?`<span><i style="background:${GPC}"></i>GPS real aparte: total de la semana (promedio del grupo)</span><span><i style="background:${GPH}"></i>HSR del GPS (barra fina)</span>`:'');
 const gpj=WK.filter(wk=>((window.SES_GPSW||{})[wk]||[]).length).map(wk=>{const L=window.SES_GPSW[wk];return`<details class="sa-gj"><summary>GPS real por jugador · semana ${wn(wk)} (${wl(wk)}) · ${L.length} jugadores</summary><div class="sw-tb"><table><thead><tr><th>Jugador</th><th>Grupo</th><th>Puesto</th><th>Días</th><th>Total (m)</th><th>HSR (m)</th><th>Vel. máx. (km/h)</th><th>% de su Vmax</th></tr></thead><tbody>${L.map(x=>`<tr${x.g===mg&&mg?' class="t"':''}><td>${e(x.n)}</td><td>${x.g?'G'+x.g:'sin test'}</td><td>${x.l?LC[x.l]:'–'}</td><td>${x.k}</td><td><b>${fm(x.d)}</b></td><td><b>${fm(x.h)}</b></td><td><b>${x.v!=null?String(x.v).replace('.',','):'–'}</b></td><td title="${x.vr?'Vmax de referencia (la mayor entre MÁXIMOS y todo su historial GPS): '+String(x.vr).replace('.',',')+' km/h':''}">${x.vp!=null?x.vp+'%':'–'}</td></tr>`).join('')}</tbody></table></div><p class="sw-s">Suma de la fila TOTAL de cada día con GPS (STATSports). Vel. máx. = pico de velocidad de la semana; % de su Vmax = contra su velocidad máxima de referencia: la mayor entre la pestaña MÁXIMOS y todo su historial de GPS (si el pico es de esta semana, da 100%). En el gráfico, cada grupo muestra el promedio de sus jugadores con GPS; los que no hicieron el test de 1000 m no tienen grupo y solo figuran acá.</p></details>`}).join('');
 const tb=`<div class="sw-tb"><table><thead><tr><th>Grupo</th><th>Semana</th>${ZN.map((z,i)=>used[i]?`<th>${e(z.k)}</th>`:'').join('')}<th>Total planificación</th>${hasG?'<th>GPS m</th><th>GPS HSR</th>':''}</tr></thead><tbody>${gs.map(g=>W.map(({wk,D},j)=>`<tr${j===0?' class="g1"':''}><td>${j===0?'G'+g:''}</td><td>${wn(wk)} · ${wl(wk)}</td>${D[g].z.map((x,i)=>used[i]?`<td>${fm(x)}</td>`:'').join('')}<td><b>${fm(tot(D,g))}</b></td>${hasG?`<td>${D[g].gd?fm(D[g].gd):'–'}</td><td>${D[g].gd?fm(D[g].gh):'–'}</td>`:''}</tr>`).join('')).join('')}</tbody></table></div>`;
 return`<div class="card sa"><h3>Acumulado semanal por grupo · metros e intensidades</h3><p class="sw-s">Cada grupo con todas las semanas, una debajo de la otra (${W.map(x=>'semana '+wn(x.wk)+': '+wl(x.wk)).join(' · ')}). En cada semana, la barra gruesa son los metros de campo planificados, repartidos por intensidad (% de la VFA del grupo). El HSR no se estima desde la planificación, porque la velocidad no es constante en cada tramo: sale solo del GPS real. <b>% HSR = sobre el total de metros del GPS de la semana</b> (no contra el partido)${hasG?'. Los datos de GPS van aparte, en verde debajo de cada semana, porque no todos los jugadores usan GPS: solo en los grupos con jugadores medidos: total real de la semana (filas TOTAL de cada día), promedio de los n jugadores con GPS del grupo; no se suman al total de la planificación. El detalle por jugador está abajo':''}${mg?'. Tu grupo en rojo':''}.</p><div class="sw-l">${leg}</div>${rows}<details><summary>Ver tabla</summary>${tb}</details>${gpj}</div>`;
};
})();
