/* Sección GPS: datos de la planilla GPS STATSports PUCARÁ (gps.js) */
(()=>{
const G=window.GPS,$=id=>document.getElementById(id);
if(!G||!$('s-gps'))return;
$('s-gps').innerHTML="\n  <div class=\"head\"><div><h2>GPS · carga externa</h2><p id=\"gsub\">Análisis de los datos de STATSports del plantel: carga semanal, partido contra entrenamiento, demandas por puesto, relación aguda:crónica y alertas.</p></div></div>\n  <div class=\"kpi\" id=\"gkpi\"></div>\n  <div class=\"card\" style=\"margin-bottom:16px\"><h3>Lectura rápida</h3><p class=\"sub\">Conclusiones calculadas con los datos de la planilla; se actualizan solas.</p><ul class=\"gins\" id=\"gins\"></ul></div>\n  <div class=\"card\" style=\"margin-bottom:16px\"><div class=\"ghead\"><div><h3>Carga semanal del equipo</h3><p class=\"sub\" id=\"gwsub\"></p></div><select id=\"gwm\" aria-label=\"Métrica de la carga semanal\"></select></div><div class=\"gleg\"><span><i style=\"background:var(--gt)\"></i>Entrenamientos</span><span><i style=\"background:var(--gm)\"></i>Partido</span></div><div id=\"gweek\"></div></div>\n  <div class=\"card\" style=\"margin-bottom:16px\"><h3>Partido contra entrenamiento</h3><p class=\"sub\">Promedio por jugador. Partido: solo jugadores con 50 minutos o más. El % dice cuánto de la demanda de partido se cubre en cada entrenamiento. Objetivos: columnas MARTES (100%) y JUEVES (70%) de la pestaña \"métricas a entrenar\"; en objetivo es hasta un 15% de diferencia.</p><div class=\"scroll\"><table class=\"gt\" id=\"gmt\"></table></div></div>\n  <div class=\"two\" style=\"margin-bottom:16px\">\n   <div class=\"card\"><h3>1° tiempo contra 2° tiempo</h3><p class=\"sub\">Promedio por jugador con las dos mitades registradas (20 minutos o más en cada una). Una caída grande en el 2° tiempo indica fatiga o cambios en el juego.</p><div class=\"scroll\"><table class=\"gt\" id=\"ght\"></table></div></div>\n   <div class=\"card\"><h3>Exposición a velocidad máxima</h3><p class=\"sub\">Sesiones en las que cada jugador llegó al 90% de su velocidad máxima de partido (pestaña MÁXIMOS). Sin esa exposición sube el riesgo de lesión de isquiotibiales cuando el partido exige un sprint.</p><div class=\"scroll\" style=\"max-height:470px;overflow-y:auto\"><table class=\"gt\" id=\"gvx\"></table></div></div>\n  </div>\n  <div class=\"card\" style=\"margin-bottom:16px\"><h3>Demandas de partido por puesto</h3><p class=\"sub\">Promedio por jugador y partido (50 minutos o más). El fondo más intenso marca el puesto con el valor más alto de cada columna.</p><div class=\"scroll\"><table class=\"gt\" id=\"gpos\"></table></div></div>\n  <div class=\"card\" style=\"margin-bottom:16px\"><div class=\"ghead\"><div><h3>Relación aguda:crónica (ACWR)</h3><p class=\"sub\">Carga de los últimos 7 días dividida por el promedio semanal de los últimos 28 días, al cierre de cada semana. Entre 0,8 y 1,3 es la zona recomendada; arriba de 1,5 sube el riesgo de lesión. Se calcula desde la 4° semana de datos de cada jugador. Si un jugador no tuvo GPS en alguna de las 4 semanas, su casilla se ve más clara y no entra en el ACWR del equipo, para no alterarlo. Después de un corte (vacaciones de invierno, semanas sin GPS) el ACWR sale alto porque la carga crónica bajó: es justo cuando conviene progresar con cuidado.</p></div><select id=\"gam\" aria-label=\"Métrica del ACWR\"><option value=\"dist\">Distancia total</option><option value=\"hsr\">HSR</option><option value=\"dsl\">DSL</option></select></div>\n   <div class=\"gleg\"><span><i style=\"background:var(--gz0)\"></i>Menos de 0,8</span><span><i style=\"background:var(--gz1)\"></i>0,8 a 1,3</span><span><i style=\"background:var(--gz2)\"></i>1,3 a 1,5</span><span><i style=\"background:var(--gz3)\"></i>Más de 1,5</span></div>\n   <div id=\"gacl\"></div><div class=\"scroll\" style=\"max-height:620px;overflow-y:auto\"><table class=\"heat gheat\" id=\"gac\"></table></div></div>\n  <div class=\"card\" style=\"margin-bottom:16px\"><h3>Alertas</h3><p class=\"sub\">Puntos para revisar con el staff médico y técnico.</p><div id=\"gal\"></div></div>\n  <div class=\"card\" style=\"margin-bottom:16px\" id=\"gpl\"><div class=\"ghead\"><div><h3>Perfil GPS del jugador</h3><p class=\"sub\" id=\"gpsub\"></p></div><div class=\"rctl\" style=\"margin:0\"><select id=\"gpj\" aria-label=\"Jugador\"></select><select id=\"gpm\" aria-label=\"Métrica del gráfico\"></select></div></div>\n   <div class=\"gpf\" id=\"gpf\"></div>\n  </div>\n  <div class=\"card\"><h3>Glosario</h3><dl class=\"gdl\">\n   <dt>Distancia total</dt><dd>Metros recorridos en la sesión.</dd>\n   <dt>Metros por minuto</dt><dd>Distancia dividida por los minutos: mide la intensidad, no el volumen.</dd>\n   <dt>HSR</dt><dd>Carrera a alta velocidad: metros por encima de 5,5 m/s (19,8 km/h).</dd>\n   <dt>HID</dt><dd>Distancia de alta intensidad: de 4,1 a 5,5 m/s (15 a 19,8 km/h). STATSports la combina con la distancia en aceleración y desaceleración.</dd>\n   <dt>Sprint</dt><dd>Metros y cantidad de esfuerzos en zona de sprint.</dd>\n   <dt>ACC + / ACC −</dt><dd>Aceleraciones y desaceleraciones intensas. Las desaceleraciones son las que más daño muscular producen.</dd>\n   <dt>Impactos</dt><dd>Golpes y contactos registrados por el acelerómetro (tackles, rucks, caídas).</dd>\n   <dt>DSL</dt><dd>Dynamic Stress Load: carga mecánica acumulada por los impactos. Sirve como indicador de fatiga.</dd>\n   <dt>ACWR</dt><dd>Relación entre la carga aguda (7 días) y la crónica (28 días). Saltos bruscos de carga elevan el riesgo de lesión.</dd>\n   <dt>Máximo de partido</dt><dd>El valor de la pestaña MÁXIMOS, que sale solo de partidos. En entrenamiento puede haber picos más altos (por ejemplo, sprints lanzados): son normales, no generan alertas y ese día el % puede pasar el 100%.</dd>\n  </dl></div>\n  <div class=\"gtip\" id=\"gtip\" role=\"tooltip\" hidden></div>\n ";
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=(v,d=0)=>v==null||!isFinite(v)?'·':v.toLocaleString('es-AR',{minimumFractionDigits:d,maximumFractionDigits:d});
const pc=v=>v==null||!isFinite(v)?'·':Math.abs(v)<.5?'0%':(v>0?'+':'')+nf(v,0)+'%';
const avg=a=>{a=a.filter(v=>v!=null&&isFinite(v));return a.length?a.reduce((s,x)=>s+x,0)/a.length:null};
const sum=a=>a.reduce((s,x)=>s+(x||0),0);
const fd=s=>s.slice(8,10)+'/'+s.slice(5,7);
const MON=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const fl=s=>+s.slice(8,10)+' '+MON[+s.slice(5,7)-1];
const DOW=['','lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const M={dist:['Distancia total','m',0],mpm:['Metros por minuto','m/min',0],hsr:['HSR (>19,8 km/h)','m',0],hid:['HID (15-19,8 km/h)','m',0],spr:['Distancia en sprint','m',0],nspr:['Sprints','n°',0],imp:['Impactos','n°',0],accp:['Aceleraciones (ACC +)','n°',0],accm:['Desaceleraciones (ACC −)','n°',0],dsl:['DSL','UA',0],vmax:['Velocidad máxima','km/h',1],min:['Minutos','min',0],hravg:['FC media','lpm',0],hrmax:['FC máxima','lpm',0]};
const ADD=['dist','hsr','hid','spr','nspr','imp','accp','accm','dsl'];
const S=G.sessions,P=G.players;
const D=G.day.map(r=>{const o={p:r[0],s:r[1],c:r[2],pos:r[3]||P[r[0]].pos};G.keys.forEach((k,i)=>o[k]=r[4+i]);if(!o.hrmax)o.hrmax=null;if(!o.hravg)o.hravg=null;o.f=S[o.s].f;o.m=S[o.s].p===1;o.dw=S[o.s].dw;return o});
const H=G.halves.map(r=>{const o={p:r[0],s:r[1],h:r[2]};G.keys.forEach((k,i)=>o[k]=r[3+i]);return o});
const FULL=D.filter(x=>x.m&&x.min>=50),TRN=D.filter(x=>!x.m);
const dt=s=>new Date(s+'T00:00');const iso=d=>d.toISOString().slice(0,10);
const monday=s=>{const d=dt(s);d.setDate(d.getDate()-(d.getDay()+6)%7);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const addD=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const dates=D.map(x=>x.f).sort(),F0=dates[0],F1=dates[dates.length-1];
const WEEKS=[];for(let w=monday(F0);w<=monday(F1);w=addD(w,7))WEEKS.push(w);
const wk=s=>monday(s);
/* Vínculo con la ficha de la web, si el nombre coincide con DATOS DE JUGADORES */
const norm=s=>String(s).normalize('NFKD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/^\d+\.\s*/,'').split(/\s+/).filter(Boolean);
const DBP=(window.DB&&DB.players)||[];
P.forEach(p=>{const a=norm(p.n);let b=null,bs=1;DBP.forEach(q=>{const t=norm(q.n),s=a.filter(w=>t.includes(w)).length;if(s>bs){bs=s;b=q}});p.web=b?b.id:null});
/* Máximo de referencia: pestaña MÁXIMOS (sale solo de partidos); si falta, el mayor registrado en partido. Los picos de entrenamiento no lo cambian. */
const REF=P.map((p,i)=>{const mx=G.max[p.n]||{},o={};Object.keys(M).forEach(k=>{const seen=Math.max(0,...D.filter(x=>x.p===i&&x.m&&x[k]!=null).map(x=>x[k]));o[k]=(mx[k]||seen)||null;o['_'+k]=mx[k]||null});return o});

/* Tooltip */
const tip=$('gtip');
const showTip=(el,x,y)=>{tip.innerHTML=el.dataset.tip;tip.hidden=false;const r=tip.getBoundingClientRect();let L=x+14,T=y+14;if(L+r.width>innerWidth-8)L=x-r.width-14;if(T+r.height>innerHeight-8)T=y-r.height-14;tip.style.left=Math.max(8,L)+'px';tip.style.top=Math.max(8,T)+'px'};
$('s-gps').addEventListener('pointermove',e=>{const el=e.target.closest('[data-tip]');if(el)showTip(el,e.clientX,e.clientY);else tip.hidden=true});
$('s-gps').addEventListener('pointerleave',()=>tip.hidden=true);
$('s-gps').addEventListener('focusin',e=>{const el=e.target.closest('[data-tip]');if(el){const r=el.getBoundingClientRect();showTip(el,r.left+r.width/2,r.top)}});
$('s-gps').addEventListener('focusout',()=>tip.hidden=true);

/* Ejes */
const nice=v=>{if(v<=0)return 1;const e=10**Math.floor(Math.log10(v)),f=v/e;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*e};
function axes(W,Hh,L,T,R,B,mx,fmt){const st=nice(mx/4),top=Math.ceil(mx/st)*st;let s='';for(let v=0;v<=top+1e-9;v+=st){const y=T+(Hh-T-B)*(1-v/top);s+=`<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" stroke="var(--ggrid)" stroke-width="1"/><text x="${L-8}" y="${y+4}" text-anchor="end">${fmt?fmt(v):nf(v)}</text>`}return{s,top}}

/* Métricas por semana y por jugador */
const byWeek={};D.forEach(x=>{const w=wk(x.f);(byWeek[w]=byWeek[w]||[]).push(x)});
function weekAgg(k){return WEEKS.map(w=>{const L=byWeek[w]||[],np=new Set(L.map(x=>x.p)).size;return{w,np,t:np?sum(L.filter(x=>!x.m).map(x=>x[k]))/np:0,m:np?sum(L.filter(x=>x.m).map(x=>x[k]))/np:0,ns:new Set(L.filter(x=>!x.m).map(x=>x.s)).size,rv:[...new Set(L.filter(x=>x.m).map(x=>S[x.s].rv).filter(Boolean))].join(', ')}})}

/* ACWR */
function acwr(k){
 const out=P.map(()=>({}));
 P.forEach((p,i)=>{const day={};let first=null;D.filter(x=>x.p===i).forEach(x=>{day[x.f]=(day[x.f]||0)+(x[k]||0);if(!first||x.f<first)first=x.f});
  WEEKS.forEach(w=>{const end=addD(w,6);if(!first||addD(first,21)>end)return;let a=0,c=0;for(let j=0;j<28;j++){const v=day[addD(end,-j)]||0;c+=v;if(j<7)a+=v}c/=4;const full=[0,7,14,21].every(n=>Object.keys(day).some(d=>d>=addD(w,-n)&&d<=addD(w,6-n)));out[i][w]={a,c,r:c>0?a/c:null,full}})});
 return out}
const zone=r=>r==null?'na':r<.8?'z0':r<=1.3?'z1':r<=1.5?'z2':'z3';
const ZC={z0:'var(--gz0)',z1:'var(--gz1)',z2:'var(--gz2)',z3:'var(--gz3)'};

/* KPIs */
const mt=avg(FULL.map(x=>x.dist)),mh=avg(FULL.map(x=>x.hsr)),best=D.reduce((b,x)=>x.vmax>(b?.vmax||0)?x:b,null);
const nM=S.filter(s=>s.p).length,nT=S.length-nM;
$('gsub').textContent=`Datos de STATSports del ${fl(F0)} al ${fl(F1)} de ${F1.slice(0,4)} (planilla ${G.src}). Carga semanal, partido contra entrenamiento, demandas por puesto, relación aguda:crónica y alertas.`;
$('gkpi').innerHTML=[[nT,'entrenamientos con GPS'],[nM,'partidos con GPS'],[P.length,'jugadores con GPS'],[nf(mt),'metros por jugador en partido'],[nf(mh),'metros de HSR por jugador en partido'],[nf(best.vmax,1),`km/h, velocidad máxima (${esc(P[best.p].n)})`]].map(([v,l])=>`<div class="card"><b>${v}</b><span>${l}</span></div>`).join('');

/* Partido vs entrenamiento */
const OBJ={};(G.obj||[]).forEach(r=>{const n=r[0].toUpperCase(),k=/^HID/.test(n)?'hid':/^HSR/.test(n)?'hsr':/^SPRINTS/.test(n)?'nspr':/^SPRINT/.test(n)?'spr':/^IMPACT/.test(n)?'imp':/^ACC \+/.test(n)?'accp':/^ACC -/.test(n)?'accm':/^DSL/.test(n)?'dsl':null;if(k)OBJ[k]={mar:r[5],jue:r[6],opt:r[3]}});
const TUE=TRN.filter(x=>x.dw===2),THU=TRN.filter(x=>x.dw===4);
const st=(v,o)=>{if(v==null||!o)return'';const r=v/o;return r<.85?`<span class="gst lo">▼ ${nf((1-r)*100)}% bajo</span>`:r>1.15?`<span class="gst hi">▲ ${nf((r-1)*100)}% arriba</span>`:'<span class="gst ok">✓ en objetivo</span>'};
const MVT=['dist','mpm','hsr','hid','spr','nspr','imp','accp','accm','dsl','vmax','min','hravg'];
const RS={};MVT.forEach(k=>RS[k]={m:avg(FULL.map(x=>x[k])),t:avg(TUE.map(x=>x[k])),j:avg(THU.map(x=>x[k]))});
$('gmt').innerHTML=`<thead><tr><th>Métrica</th><th>Partido</th><th>Martes</th><th>% del partido</th><th>Objetivo martes</th><th>Jueves</th><th>% del partido</th><th>Objetivo jueves</th></tr></thead><tbody>${MVT.map(k=>{const r=RS[k],o=OBJ[k],d=M[k][2];return`<tr><td>${M[k][0]} <small>${M[k][1]}</small></td><td><b>${nf(r.m,d)}</b></td><td>${nf(r.t,d)}</td><td>${r.m?nf(r.t/r.m*100)+'%':'·'}</td><td>${o?`${nf(o.mar)} ${st(r.t,o.mar)}`:'·'}</td><td>${nf(r.j,d)}</td><td>${r.m?nf(r.j/r.m*100)+'%':'·'}</td><td>${o?`${nf(o.jue)} ${st(r.j,o.jue)}`:'·'}</td></tr>`}).join('')}</tbody>`;

/* Mitades */
const HB={};H.forEach(x=>{const k=x.p+'_'+x.s;(HB[k]=HB[k]||{})[x.h]=x});const HP=Object.values(HB).filter(o=>o[1]&&o[2]&&o[1].min>=20&&o[2].min>=20);
const HM=['dist','mpm','hsr','hid','spr','imp','accp','accm','dsl','vmax'];const HR={};
HM.forEach(k=>{const a=avg(HP.map(o=>o[1][k])),b=avg(HP.map(o=>o[2][k]));HR[k]={a,b,d:a?(b-a)/a*100:null}});
$('ght').innerHTML=`<thead><tr><th>Métrica</th><th>1° tiempo</th><th>2° tiempo</th><th>Cambio</th></tr></thead><tbody>${HM.map(k=>{const r=HR[k],d=M[k][2];return`<tr><td>${M[k][0]} <small>${M[k][1]}</small></td><td>${nf(r.a,d)}</td><td>${nf(r.b,d)}</td><td class="delta ${r.d<-5?'dn':r.d>5?'up':''}">${pc(r.d)}</td></tr>`}).join('')}</tbody>`;

/* Puestos */
const ORD=['1° LINEA','2° LINEA','3° LINEA','MEDIO SCRUM','APERTURA','CENTRO','WING','FULL BACK'],FW=['1° LINEA','2° LINEA','3° LINEA'];
const SH={min:'Min.',dist:'Distancia',mpm:'Intensidad',hsr:'HSR',hid:'HID',spr:'Sprint',nspr:'Sprints',imp:'Impactos',accp:'ACC +',accm:'ACC −',dsl:'DSL',vmax:'Vel. máx.'};
const PM=['min','dist','mpm','hsr','hid','spr','nspr','imp','accp','accm','dsl','vmax'];
const grp=L=>{const o={n:L.length,j:new Set(L.map(x=>x.p)).size};PM.forEach(k=>o[k]=avg(L.map(x=>x[k])));return o};
const POS=ORD.map(p=>({p,...grp(FULL.filter(x=>x.pos===p))})).filter(r=>r.n);
const FWD=grp(FULL.filter(x=>FW.includes(x.pos))),BCK=grp(FULL.filter(x=>x.pos&&!FW.includes(x.pos)));
const cmx={};PM.forEach(k=>{const v=POS.filter(r=>r.n>=3).map(r=>r[k]);cmx[k]=[Math.min(...v),Math.max(...v)]});
const shade=(k,v,n)=>{if(n<3||v==null||k==='min')return'';const[a,b]=cmx[k],t=b>a?(v-a)/(b-a):0;return` style="background:color-mix(in srgb,var(--blue3) ${Math.round(4+t*30)}%,transparent)"`};
$('gpos').innerHTML=`<thead><tr><th>Puesto</th><th>Partidos</th>${PM.map(k=>`<th>${SH[k]}<br><small>${M[k][1]}</small></th>`).join('')}</tr></thead><tbody>${POS.map(r=>`<tr><td>${esc(r.p)}${r.n<3?' <small>(pocos datos)</small>':''}</td><td>${r.n} <small>· ${r.j} jug.</small></td>${PM.map(k=>`<td${shade(k,r[k],r.n)}>${nf(r[k],M[k][2])}</td>`).join('')}</tr>`).join('')}${[['Forwards',FWD],['Backs',BCK]].map(([l,r],i)=>`<tr${i?'':' class="sep"'}><td>${l}</td><td>${r.n} <small>· ${r.j} jug.</small></td>${PM.map(k=>`<td><b>${nf(r[k],M[k][2])}</b></td>`).join('')}</tr>`).join('')}</tbody>`;

/* Carga semanal (gráfico) */
$('gwm').innerHTML=ADD.map(k=>`<option value="${k}">${M[k][0]}</option>`).join('');
function weekChart(){const k=$('gwm').value,A=weekAgg(k),W=1000,Hh=330,L=56,T=22,R=8,B=52,n=A.length,bw=(W-L-R)/n;
 const ax=axes(W,Hh,L,T,R,B,Math.max(...A.map(a=>a.t+a.m)));const y=v=>(Hh-T-B)*v/ax.top;
 let s=ax.s;A.forEach((a,i)=>{const x=L+i*bw+2,w=Math.max(2,bw-4),ht=y(a.t),hm=y(a.m),base=Hh-B;
  if(a.t)s+=`<rect x="${x}" y="${base-ht}" width="${w}" height="${ht}" rx="3" fill="var(--gt)"/>`;
  if(a.m)s+=`<rect x="${x}" y="${base-ht-hm-(a.t?2:0)}" width="${w}" height="${hm}" rx="3" fill="var(--gm)"/>`;
  if(a.t+a.m)s+=`<text x="${x+w/2}" y="${base-ht-hm-(a.t&&a.m?2:0)-5}" text-anchor="middle" style="font:700 ${bw<34?9.5:11}px Inter,sans-serif;fill:var(--ink)">${nf(a.t+a.m)}</text>`;
  s+=`<text transform="translate(${x+w/2},${Hh-B+12}) rotate(-45)" text-anchor="end" style="font-size:10.5px">${fd(a.w)}</text>`;
  s+=`<rect class="hit" tabindex="0" x="${L+i*bw}" y="${T}" width="${bw}" height="${Hh-T-B}" data-tip="<b>Semana del ${fl(a.w)}</b><br>${a.np?`${a.np} jugadores · ${a.ns} entrenamiento${a.ns===1?'':'s'}<br>Entrenamientos: ${nf(a.t)} ${M[k][1]}${a.m?`<br>Partido${a.rv?' vs '+esc(a.rv):''}: ${nf(a.m)} ${M[k][1]}`:''}<br>Total: <b>${nf(a.t+a.m)}</b> ${M[k][1]} por jugador`:'Sin datos de GPS'}"/>`});
 $('gweek').innerHTML=`<svg class="gsvg" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Carga semanal promedio por jugador: ${esc(M[k][0])}">${s}</svg>`;
 const v=A.filter(a=>a.np).map(a=>a.t+a.m),pk=A.reduce((b,a)=>a.t+a.m>b.t+b.m?a:b);
 $('gwsub').textContent=`Total semanal promedio por jugador, en ${M[k][1]}. Promedio de la temporada: ${nf(avg(v))}. Semana más cargada: ${fl(pk.w)} (${nf(pk.t+pk.m)}). Pasá el cursor por una barra para ver el detalle.`}
$('gwm').onchange=weekChart;weekChart();

/* ACWR (tabla de calor + línea del equipo) */
function acwrView(){const k=$('gam').value,A=acwr(k),Wv=WEEKS.filter(w=>A.some(o=>o[w]&&o[w].r!=null));
 const order=P.map((p,i)=>i).filter(i=>Object.values(A[i]).some(o=>o.a&&o.r!=null)).sort((a,b)=>P[a].n.localeCompare(P[b].n));
 $('gac').innerHTML=`<thead><tr><th>Jugador</th>${Wv.map(w=>`<th>${fd(w)}</th>`).join('')}</tr></thead><tbody>${order.map(i=>`<tr><td>${esc(P[i].n)}</td>${Wv.map(w=>{const o=A[i][w];if(!o)return'<td class="c"><span class="na">·</span></td>';const z=zone(o.a?o.r:null);return`<td class="c"><span class="${z}" ${z!=='na'?`style="background:${ZC[z]}${o.full?'':';opacity:.4'}"`:''} tabindex="0" data-tip="<b>${esc(P[i].n)}</b><br>Semana del ${fl(w)}<br>Aguda (7 días): ${nf(o.a)} ${M[k][1]}<br>Crónica (prom. semanal 28 días): ${nf(o.c)} ${M[k][1]}<br>ACWR: <b>${o.a?nf(o.r,2):'sin carga esa semana'}</b>${o.full?'':'<br>Dato incompleto: alguna de las 4 semanas no tiene GPS. No entra en el ACWR del equipo.'}">${o.a?nf(o.r,1):'·'}</span></td>`}).join('')}</tr>`).join('')}</tbody>`;
 /* línea del equipo */
 const TL=Wv.map(w=>{const v=A.map(o=>o[w]).filter(o=>o&&o.c>0&&o.a>0&&o.full);return{w,r:v.length?sum(v.map(o=>o.a))/sum(v.map(o=>o.c)):null}}),W=1000,Hh=240,L=40,T=22,R=10,B=48,n=TL.length;
 if(n<2){$('gacl').innerHTML='';return}
 const top=Math.max(2,...TL.map(t=>t.r||0)),y=v=>T+(Hh-T-B)*(1-v/top),x=i=>L+(W-L-R)*i/(n-1);
 let s=`<rect x="${L}" y="${y(1.3)}" width="${W-L-R}" height="${y(.8)-y(1.3)}" fill="var(--gz1)" opacity=".13"/>`;
 [0,.5,1,1.5,2].filter(v=>v<=top).forEach(v=>s+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--ggrid)"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${nf(v,1)}</text>`);
 s+=`<line x1="${L}" x2="${W-R}" y1="${y(1.5)}" y2="${y(1.5)}" stroke="var(--gz3)" stroke-dasharray="5 4"/><text x="${W-R}" y="${y(1.5)-5}" text-anchor="end">riesgo 1,5</text>`;
 s+=`<polyline points="${TL.map((t,i)=>t.r==null?'':x(i)+','+y(t.r)).join(' ')}" fill="none" stroke="var(--gt)" stroke-width="2" stroke-linejoin="round"/>`;
 TL.forEach((t,i)=>{if(t.r==null)return;s+=`<circle cx="${x(i)}" cy="${y(t.r)}" r="4.5" fill="var(--gt)" stroke="var(--card)" stroke-width="2"/>`;s+=`<text x="${x(i)}" y="${y(t.r)-9}" text-anchor="middle" style="font:700 10.5px Inter,sans-serif;fill:var(--ink);paint-order:stroke;stroke:var(--card);stroke-width:3px">${nf(t.r,2)}</text><text transform="translate(${x(i)},${Hh-B+12}) rotate(-45)" text-anchor="end" style="font-size:10.5px">${fd(t.w)}</text>`;s+=`<rect class="hit" tabindex="0" x="${x(i)-(W-L-R)/(n-1)/2}" y="${T}" width="${(W-L-R)/(n-1)}" height="${Hh-T-B}" data-tip="<b>Equipo · semana del ${fl(t.w)}</b><br>ACWR: <b>${nf(t.r,2)}</b>"/>`});
 $('gacl').innerHTML=`<h4 style="margin:8px 0 2px;font:700 15px Outfit,sans-serif">Equipo</h4><svg class="gsvg" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="ACWR del equipo por semana">${s}</svg><h4 style="margin:12px 0 6px;font:700 15px Outfit,sans-serif">Por jugador</h4>`;
 return A}
$('gam').onchange=acwrView;

/* Exposición a velocidad */
const last4=addD(monday(F1),-21);
const VX=P.map((p,i)=>{const ref=REF[i].vmax,L=D.filter(x=>x.p===i),hit=L.filter(x=>x.vmax>=.9*ref);return{i,ref,n:L.length,h:hit.length,r4:L.filter(x=>x.f>=last4).length,h4:hit.filter(x=>x.f>=last4).length,lastHit:hit.length?hit[hit.length-1].f:null}}).sort((a,b)=>(!a.r4)-(!b.r4)||a.h4/(a.r4||1)-b.h4/(b.r4||1)||a.h/a.n-b.h/b.n);
$('gvx').innerHTML=`<thead><tr><th>Jugador</th><th>Últ. 4 sem.</th><th>Temporada</th></tr></thead><tbody>${VX.map(v=>`<tr data-tip="<b>${esc(P[v.i].n)}</b><br>Velocidad máxima de partido: ${nf(v.ref,1)} km/h<br>90%: ${nf(v.ref*.9,1)} km/h<br>Última vez: ${v.lastHit?fl(v.lastHit):'nunca'}"><td>${esc(P[v.i].n)}<br><small>ref. ${nf(v.ref,1)} km/h</small></td><td>${v.r4?`${v.h4} de ${v.r4}${v.h4?'':'<br><span class="gst lo" style="margin:2px 0 0">▼ sin exposición</span>'}`:'<small>sin sesiones</small>'}</td><td>${v.h} de ${v.n}<br><small>${nf(v.h/v.n*100)}%</small></td></tr>`).join('')}</tbody>`;

/* Alertas */
function alerts(A){const al=[];
 /* ACWR > 1,5 */
 const hi=[],inc=[];P.forEach((p,i)=>Object.entries(A[i]).forEach(([w,o])=>{if(o.r>1.5&&o.a)(o.full?hi:inc).push({i,w,r:o.r})}));hi.sort((a,b)=>b.w.localeCompare(a.w));
 const gap=inc.length;
 if(hi.length)al.push(['hi','ACWR por encima de 1,5 (distancia)',`${hi.length} semanas-jugador en zona de riesgo con datos completos (GPS en las 4 semanas). Otras ${gap} quedan afuera por datos incompletos (semanas sin GPS). Las más recientes: ${hi.slice(0,6).map(h=>`${esc(P[h.i].n)} (${fd(h.w)}, ${nf(h.r,2)})`).join(' · ')}.`]);
 /* Picos semanales > 30% contra la semana anterior */
 const sp=[];P.forEach((p,i)=>{for(let j=1;j<WEEKS.length;j++){const a=sum((byWeek[WEEKS[j-1]]||[]).filter(x=>x.p===i).map(x=>x.hsr)),b=sum((byWeek[WEEKS[j]]||[]).filter(x=>x.p===i).map(x=>x.hsr));if(a>150&&b>a*1.5&&b-a>200)sp.push({i,w:WEEKS[j],a,b})}});sp.sort((a,b)=>b.w.localeCompare(a.w));
 if(sp.length)al.push(['lo','Saltos de HSR de más del 50% de una semana a la otra',`${sp.length} casos. Recientes: ${sp.slice(0,5).map(s=>`${esc(P[s.i].n)} (${fd(s.w)}: ${nf(s.a)} → ${nf(s.b)} m)`).join(' · ')}.`]);
 /* Partidos atípicos (z de HSR contra sus propios partidos) */
 const zl=[];P.forEach((p,i)=>{const L=FULL.filter(x=>x.p===i);if(L.length<4)return;const m=avg(L.map(x=>x.hsr)),sd=Math.sqrt(avg(L.map(x=>(x.hsr-m)**2)));if(!sd)return;L.forEach(x=>{const z=(x.hsr-m)/sd;if(Math.abs(z)>=2)zl.push({i,x,z})})});
 if(zl.length)al.push(['lo','Partidos fuera de lo habitual (HSR a más de 2 desvíos de su promedio)',zl.map(o=>`${esc(P[o.i].n)} vs ${esc(S[o.x.s].rv||'·')} ${fd(o.x.f)}: ${nf(o.x.hsr)} m (${o.z>0?'muy alto':'muy bajo'})`).join(' · ')+'.']);
 /* Sin exposición a velocidad */
 const nx=VX.filter(v=>v.r4&&!v.h4);
 if(nx.length)al.push(['lo','Sin llegar al 90% de su velocidad máxima en las últimas 4 semanas',nx.map(v=>esc(P[v.i].n)).join(', ')+'.']);
 /* Asimetría */
 const as=P.map((p,i)=>{const b=avg(D.filter(x=>x.p===i&&x.bi).map(x=>x.bi));return{i,b}}).filter(o=>o.b!=null&&Math.abs(o.b-50)>=1.5);
 if(as.length)al.push(['lo','Balance izquierda/derecha desparejo (promedio a 1,5 puntos o más del 50%)',as.map(o=>`${esc(P[o.i].n)} (${nf(o.b,1)}% izq.)`).join(' · ')+'.']);
 const IC={hi:'▲ Alto',lo:'● Revisar'};
 $('gal').innerHTML=al.length?`<div class="gal">${al.map(a=>`<div><span class="gst ${a[0]}">${IC[a[0]]}</span><p><b>${a[1]}</b><small>${a[2]}</small></p></div>`).join('')}</div>`:'<p class="meta">Sin alertas.</p>';
 return{hi,sp,zl,nx,gap}}

/* Perfil del jugador */
const PJ=P.map((p,i)=>i).sort((a,b)=>P[a].n.localeCompare(P[b].n));
$('gpj').innerHTML=PJ.map(i=>`<option value="${i}">${esc(P[i].n)}</option>`).join('');
$('gpm').innerHTML=['dist','hsr','hid','spr','imp','accm','dsl','vmax','mpm'].map(k=>`<option value="${k}">${M[k][0]}</option>`).join('');
function player(){const i=+$('gpj').value,k=$('gpm').value,p=P[i],L=D.filter(x=>x.p===i),Lm=L.filter(x=>x.m),Lf=Lm.filter(x=>x.min>=50),ref=REF[i];
 $('gpsub').innerHTML=`${esc(p.pos||'Sin puesto')} · ${L.filter(x=>!x.m).length} entrenamientos y ${Lm.length} partidos con GPS${p.web!=null?` · <a href="#jugador-${p.web}" style="color:var(--blue3);font-weight:600">ver su ficha</a>`:''}`;
 const BM=['dist','mpm','hsr','hid','spr','nspr','imp','accp','accm','dsl','vmax'];
 const pos=FULL.filter(x=>x.pos===p.pos&&x.p!==i);
 const bars=BM.map(m=>{const a=avg(Lf.map(x=>x[m])),r=ref[m],pa=avg(pos.map(x=>x[m]));return`<div class="gbar" data-tip="<b>${M[m][0]}</b><br>Su promedio de partido: ${nf(a,M[m][2])} ${M[m][1]}<br>Su máximo de partido: ${nf(r,M[m][2])}<br>Promedio del puesto: ${nf(pa,M[m][2])}"><span>${M[m][0].replace(/ \(.*/,'')}</span><div class="tr"><i class="m" style="width:${a&&r?Math.min(100,a/r*100):0}%"></i></div><em>${a&&r?nf(a/r*100)+'%':'·'}</em></div>`}).join('');
 const vmx=L.reduce((b,x)=>x.vmax>(b?.vmax||0)?x:b,null);
 /* gráfico de sesiones */
 const W=760,Hh=260,Lp=52,T=14,R=10,B=30,t0=dt(F0),t1=dt(F1),xs=d=>Lp+(W-Lp-R)*(dt(d)-t0)/((t1-t0)||1);
 const vals=L.map(x=>x[k]).filter(v=>v!=null),ax=axes(W,Hh,Lp,T,R,B,Math.max(1,...vals,ref[k]||0)),ys=v=>T+(Hh-T-B)*(1-v/ax.top);
 let s=ax.s;if(ref[k])s+=`<line x1="${Lp}" x2="${W-R}" y1="${ys(ref[k])}" y2="${ys(ref[k])}" stroke="var(--gm)" stroke-dasharray="5 4" stroke-width="1.5"/><text x="${W-R}" y="${ys(ref[k])-5}" text-anchor="end">máximo de partido ${nf(ref[k],M[k][2])}</text>`;
 const months=[...new Set(D.map(x=>x.f.slice(0,7)))];months.forEach(m=>{const d=m+'-01';if(d>=F0)s+=`<text x="${xs(d)}" y="${Hh-8}" text-anchor="middle">${MON[+m.slice(5)-1]}</text>`});
 L.filter(x=>x[k]!=null).forEach(x=>{s+=`<circle cx="${xs(x.f)}" cy="${ys(x[k])}" r="${x.m?6:4.5}" fill="${x.m?'var(--gm)':'var(--gt)'}" stroke="var(--card)" stroke-width="2"/><circle class="hit" tabindex="0" cx="${xs(x.f)}" cy="${ys(x[k])}" r="11" data-tip="<b>${x.m?'Partido vs '+esc(S[x.s].rv||'·'):'Entrenamiento ('+DOW[x.dw]+')'}</b><br>${fl(x.f)} · ${nf(x.min)} min<br>${M[k][0]}: <b>${nf(x[k],M[k][2])}</b> ${M[k][1]}${ref[k]?` (${nf(x[k]/ref[k]*100)}% de su máximo de partido)`:''}"/>`});
 const A=acwr('dist')[i],aw=WEEKS.filter(w=>A[w]&&A[w].a&&A[w].r!=null),la=aw.length?A[aw[aw.length-1]]:null;
 $('gpf').innerHTML=`<div><h4>Partido promedio contra su máximo</h4><p class="sub" style="margin:0 0 6px">${Lf.length} partidos de 50 minutos o más. Barra: su promedio como % de su máximo de partido (pestaña MÁXIMOS).</p>${Lf.length?bars:'<p class="meta">Sin partidos completos con GPS.</p>'}
  <div class="facts" style="margin-top:14px"><div><b>${vmx?nf(vmx.vmax,1):'·'}</b><span>km/h máx. (${vmx?fd(vmx.f):'·'})</span></div><div><b>${nf(avg(Lf.map(x=>x.dist)))}</b><span>m por partido</span></div><div><b>${nf(avg(Lf.map(x=>x.hsr)))}</b><span>m HSR por partido</span></div><div><b>${la?nf(la.r,2):'·'}</b><span>último ACWR (distancia)</span></div></div></div>
  <div><h4>Sesión por sesión</h4><div class="gleg"><span><i style="background:var(--gt)"></i>Entrenamiento</span><span><i style="background:var(--gm)"></i>Partido</span></div><svg class="gsvg" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${esc(M[k][0])} de ${esc(p.n)} por sesión">${s}</svg></div>`}
$('gpj').onchange=player;$('gpm').onchange=player;

const A0=acwrView(),AL=alerts(acwr('dist'));player();

/* Lectura rápida */
const fwH=FWD.hsr,bkH=BCK.hsr,top3=[...new Set(FULL.map(x=>x.p))].map(i=>({i,v:avg(FULL.filter(x=>x.p===i).map(x=>x.hsr)),n:FULL.filter(x=>x.p===i).length})).filter(o=>o.n>=3).sort((a,b)=>b.v-a.v).slice(0,3);
const pw=POS.filter(r=>r.n>=3).reduce((b,r)=>r.mpm>b.mpm?r:b);
const expo=(()=>{let t=0,h=0;P.forEach((p,i)=>WEEKS.forEach(w=>{const L=(byWeek[w]||[]).filter(x=>x.p===i);if(L.length){t++;if(L.some(x=>x.vmax>=.9*REF[i].vmax))h++}}));return h/t*100})();
const ins=[
 `En partido cada jugador recorre en promedio <b>${nf(RS.dist.m)} m</b> a <b>${nf(RS.mpm.m)} m/min</b>, con <b>${nf(RS.hsr.m)} m de HSR</b>, ${nf(RS.nspr.m)} sprints y ${nf(RS.accm.m)} desaceleraciones intensas.`,
 `El <b>martes</b> cubre el ${nf(RS.dist.t/RS.dist.m*100)}% de la distancia y el ${nf(RS.hsr.t/RS.hsr.m*100)}% del HSR de un partido; el <b>jueves</b>, el ${nf(RS.dist.j/RS.dist.m*100)}% y el ${nf(RS.hsr.j/RS.hsr.m*100)}%. La intensidad (m/min) del entrenamiento es el ${nf(avg(TRN.map(x=>x.mpm))/RS.mpm.m*100)}% de la de partido.`,
 OBJ.hsr?`Contra los objetivos del staff, el HSR del martes está ${RS.hsr.t>=OBJ.hsr.mar?'por encima':'por debajo'} del objetivo (${nf(RS.hsr.t)} contra ${nf(OBJ.hsr.mar)} m) y el del jueves ${RS.hsr.j>=OBJ.hsr.jue?'por encima':'por debajo'} (${nf(RS.hsr.j)} contra ${nf(OBJ.hsr.jue)} m).`:'',
 `En el <b>2° tiempo</b> la intensidad cambia ${pc(HR.mpm.d)} (m/min) y el HSR ${pc(HR.hsr.d)} respecto del 1°.`,
 `Los <b>backs</b> hacen ${nf(bkH/fwH,1)} veces el HSR de los forwards (${nf(bkH)} contra ${nf(fwH)} m); los <b>forwards</b> suman ${pc((FWD.imp/BCK.imp-1)*100)} de impactos y ${pc((FWD.dsl/BCK.dsl-1)*100)} de DSL. El puesto más intenso es <b>${esc(pw.p.toLowerCase())}</b> (${nf(pw.mpm)} m/min).`,
 top3.length?`Más HSR por partido: ${top3.map(o=>`<b>${esc(P[o.i].n)}</b> (${nf(o.v)} m)`).join(', ')}.`:'',
 `Exposición a velocidad: en el <b>${nf(expo)}%</b> de las semanas con GPS el jugador llegó al 90% de su velocidad máxima. Lo recomendable es al menos una vez por semana.`,
 `ACWR (distancia): <b>${AL.hi.length}</b> semanas-jugador con datos completos quedaron por encima de 1,5 (otras ${AL.gap} con semanas sin GPS no se cuentan). ${AL.nx.length?`${AL.nx.length} jugador${AL.nx.length===1?'':'es'} sin exposición a velocidad máxima en las últimas 4 semanas.`:''}`
].filter(Boolean);
$('gins').innerHTML=ins.map(t=>`<li>${t}</li>`).join('');
/* Índice de carga relativa: cada sesión dividida por el máximo de partido del jugador (pestaña MÁXIMOS) */
(()=>{if(!G.raw)return;
const RK=G.rk,RL={dist:'Distancia total',hid:'HID',hsr:'HSR',spr:'Sprint (m)',nspr:'Sprints (cant.)',accp:'ACC +',accm:'ACC −',imp:'Impactos',dsl:'Fatiga (DSL)',mpm:'Dist. x min'};
const RR=G.raw.map(r=>{const o={p:r[0],f:r[1],t:r[2],w:r[3]};RK.forEach((k,i)=>{const v=r[4+i],m=REF[r[0]][k];o[k]=v!=null&&m?v/m:null});return o});
const card=document.createElement('div');card.className='card';card.style.marginBottom='16px';card.id='grel';
card.innerHTML=`<h3>Índice de carga relativa</h3><p class="sub">Cada valor es la sesión dividida por el máximo de partido del jugador (pestaña MÁXIMOS): 1,00 es igual a su mejor partido. TOTAL: se suma la carga de cada jugador en las sesiones elegidas y se promedia entre los jugadores; en Dist. x min (intensidad) se promedia en vez de sumar. Elegí una o varias semanas, fechas y tipos de sesión. Para no contar dos veces, no combines FÍSICO + RUGBY con FÍSICO o RUGBY sueltos, ni PARTIDO con sus tiempos.</p>
<div class="rflt"><details class="ms" id="rf-w"><summary>Semana</summary><div></div></details><details class="ms" id="rf-f"><summary>Fecha</summary><div></div></details><details class="ms" id="rf-t"><summary>Sesión</summary><div></div></details></div>
<h4 class="rh">Equipo · promedio de los jugadores en cada sesión</h4><div class="scroll"><table class="gt rtab" id="rt-eq"></table></div>
<div class="ghead" style="margin-top:18px"><h4 class="rh" style="margin:0">Por jugador</h4><select id="rf-v" aria-label="Vista por jugador"><option value="d">Cada sesión</option><option value="s">Suma por jugador</option></select></div><div class="scroll" style="max-height:620px;overflow-y:auto"><table class="gt rtab" id="rt-j"></table></div>`;
const gl=[...$('s-gps').querySelectorAll('.card')].find(c=>c.querySelector('.gdl'));$('s-gps').insertBefore(card,gl);
const weeks=[...new Set(RR.map(r=>r.w).filter(w=>w!=null))].sort((a,b)=>a-b);
const types=['FÍSICO','RUGBY','FÍSICO + RUGBY','PARTIDO','1° TIEMPO','2° TIEMPO'].filter(t=>RR.some(r=>r.t===t)).concat([...new Set(RR.map(r=>r.t))].filter(t=>!['FÍSICO','RUGBY','FÍSICO + RUGBY','PARTIDO','1° TIEMPO','2° TIEMPO'].includes(t)));
const sel={w:new Set([weeks[weeks.length-1]]),f:null,t:new Set(['FÍSICO','RUGBY','PARTIDO'])};
const box=(id,items,set,lab)=>{const d=$(id).querySelector('div');d.innerHTML=`<label><input type="checkbox" data-all> Seleccionar todo</label>`+items.map(v=>`<label><input type="checkbox" value="${esc(v)}" ${set.has(v)?'checked':''}> ${esc(lab(v))}</label>`).join('');
 const sum=()=>{const n=set.size;$(id).querySelector('summary').textContent=`${$(id).dataset.l}: ${n===items.length?'Todas':n===1?lab([...set][0]):n?n+' elegidas':'ninguna'}`;d.querySelector('[data-all]').checked=n===items.length};
 d.onchange=e=>{const c=e.target;if(c.dataset.all!==undefined){set.clear();if(c.checked)items.forEach(v=>set.add(v));d.querySelectorAll('input[value]').forEach(x=>x.checked=c.checked)}else{const v=items.find(x=>String(x)===c.value);c.checked?set.add(v):set.delete(v)}sum();if(id==='rf-w')fillF();draw()};sum()};
$('rf-w').dataset.l='Semana';$('rf-f').dataset.l='Fecha';$('rf-t').dataset.l='Sesión';
function fillF(){const fs=[...new Set(RR.filter(r=>sel.w.has(r.w)).map(r=>r.f))].sort();sel.f=new Set(fs);box('rf-f',fs,sel.f,v=>fd(v)+'/'+v.slice(2,4))}
box('rf-w',weeks,sel.w,v=>'Semana '+v);fillF();box('rf-t',types,sel.t,v=>v);
const col=v=>{if(v==null)return'';const t=Math.max(0,Math.min(1,v));const a=t<.5?[123,228,149]:[249,226,125],b=t<.5?[249,226,125]:[244,160,154],u=t<.5?t*2:(t-.5)*2;return`background:rgb(${a.map((x,i)=>Math.round(x+(b[i]-x)*u)).join(',')});color:#0b1530`};
const cell=v=>`<td style="${col(v)}">${v==null?'·':nf(v,2)}</td>`;
const head=f=>`<thead><tr>${f}${RK.map(k=>`<th>${RL[k]}</th>`).join('')}</tr></thead>`;
$('rf-v').onchange=draw;
function draw(){const L=RR.filter(r=>sel.w.has(r.w)&&sel.f.has(r.f)&&sel.t.has(r.t));
 const S={};L.forEach(r=>{const k=r.f+'|'+r.t;(S[k]=S[k]||[]).push(r)});const ks=Object.keys(S).sort();
 const rows=ks.map(k=>{const a=S[k],o={f:a[0].f,t:a[0].t,w:a[0].w,n:new Set(a.map(r=>r.p)).size};RK.forEach(m=>o[m]=avg(a.map(r=>r[m])));return o});
 $('rt-eq').innerHTML=head('<th>Semana</th><th>Fecha</th><th>Sesión</th><th>Jug.</th>')+`<tbody>${rows.map(o=>`<tr><td>${o.w??'·'}</td><td>${fd(o.f)}</td><td>${esc(o.t)}</td><td>${o.n}</td>${RK.map(m=>cell(o[m])).join('')}</tr>`).join('')||`<tr><td colspan="${RK.length+4}" class="meta">Sin sesiones con esos filtros.</td></tr>`}</tbody>${rows.length?`<tfoot><tr class="sep"><td><b>TOTAL</b></td><td colspan="3"><small>promedio por jugador de su suma</small></td>${RK.map(m=>{const J={};L.forEach(r=>{if(r[m]!=null)(J[r.p]=J[r.p]||[]).push(r[m])});const v=Object.values(J).map(a=>m==='mpm'?avg(a):sum(a));return`<td><b>${v.length?nf(avg(v),2):'·'}</b></td>`}).join('')}</tr></tfoot>`:''}`;
 if($('rf-v').value==='s'){const J={};L.forEach(r=>(J[r.p]=J[r.p]||[]).push(r));const ps=Object.keys(J).map(Number).sort((a,b)=>P[a].n.localeCompare(P[b].n));
  $('rt-j').innerHTML=head('<th>Jugador</th><th>Sesiones</th>')+`<tbody>${ps.map(p=>`<tr><td>${esc(P[p].n)}</td><td>${J[p].length}</td>${RK.map(m=>{const v=J[p].map(r=>r[m]).filter(x=>x!=null);return`<td><b>${v.length?nf(m==='mpm'?avg(v):sum(v),2):'·'}</b></td>`}).join('')}</tr>`).join('')}</tbody>`}
 else{const D2=[...L].sort((a,b)=>a.f.localeCompare(b.f)||P[a.p].n.localeCompare(P[b.p].n));
  $('rt-j').innerHTML=head('<th>Jugador</th><th>Fecha</th><th>Sesión</th><th>Semana</th>')+`<tbody>${D2.map(r=>`<tr><td>${esc(P[r.p].n)}</td><td>${fd(r.f)}</td><td>${esc(r.t)}</td><td>${r.w??'·'}</td>${RK.map(m=>cell(r[m])).join('')}</tr>`).join('')||`<tr><td colspan="${RK.length+4}" class="meta">Sin sesiones con esos filtros.</td></tr>`}</tbody>`}}
draw();
document.addEventListener('click',e=>{card.querySelectorAll('details.ms[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});
})();
})();
