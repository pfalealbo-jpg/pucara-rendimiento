/* PDF de los grupos de resistencia (window.RES) sin librerías externas.
   window.resPDF() -> Uint8Array; window.resDescargar(btn) lo ofrece como descarga.
   En el artifact usa la capacidad "downloads"; en GitHub Pages, un enlace Blob. */
(()=>{
const W=842,H=595,M=30,GAP=12,COLS=4,HEAD=42,ROW=16;
const AZ=[0.086,0.235,0.561],RO=[0.702,0.082,0.122];
const mix=(c,a)=>c.map(v=>(v+(1-v)*a).toFixed(3)).join(' ');
const col=c=>c.map(v=>v.toFixed(3)).join(' ');
const lat=s=>String(s).replace(/[^\x20-\xff]/g,'?').replace(/[\\()]/g,'\\$&');
/* anchos Helvetica / Helvetica-Bold (1/1000) de los caracteres que se alinean a la derecha */
const WB={'0':556,'1':556,'2':556,'3':556,'4':556,'5':556,'6':556,'7':556,'8':556,'9':556,',':278,':':333,'.':278,' ':278,'m':889,'/':278,'s':556,'V':667,'A':722,'M':833,'R':722,'E':667,'F':611,'G':778,'U':722,'P':667,'O':778};
const tw=(s,sz)=>[...s].reduce((a,c)=>a+(WB[c]||600),0)*sz/1000;
const f=(x,d)=>Number(x).toFixed(d).replace('.',',');
const mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
function rr(x,y,w,h,r,top){/* rectángulo redondeado (top: solo esquinas de arriba) */
 const k=0.5523*r,b=top?0:r,kb=top?0:k;
 return `${x+b} ${y} m ${x+w-b} ${y} l ${x+w-b+kb} ${y} ${x+w} ${y+b-kb} ${x+w} ${y+b} c ${x+w} ${y+h-r} l ${x+w} ${y+h-r+k} ${x+w-r+k} ${y+h} ${x+w-r} ${y+h} c ${x+r} ${y+h} l ${x+r-k} ${y+h} ${x} ${y+h-r+k} ${x} ${y+h-r} c ${x} ${y+b} l ${x} ${y+b-kb} ${x+b-kb} ${y} ${x+b} ${y} c h`;
}
window.resPDF=function(){
 const R=window.RES;if(!R||!R.grupos)return null;
 const o=[],T=(x,y,s,sz,b,c)=>o.push(`BT /${b?'F2':'F1'} ${sz} Tf ${c||'0.08 0.1 0.15'} rg ${x.toFixed(1)} ${y.toFixed(1)} Td (${lat(s)}) Tj ET`);
 o.push(`0.937 0.945 0.965 rg 0 0 ${W} ${H} re f`);
 T(M,H-46,'Grupos de trabajo de resistencia',22,1);
 T(M,H-64,'Pucará Rugby M19 · Test de 1000 m'+(R.test?' del '+R.test:'')+' · cada grupo trabaja con su VFA de referencia',10,0,'0.35 0.38 0.45');
 const cw=(W-2*M-GAP*(COLS-1))/COLS;let y=H-84;
 for(let i=0;i<R.grupos.length;i+=COLS){
  const fila=R.grupos.slice(i,i+COLS),js=fila.map(g=>R.jug.filter(j=>j.g===g.g));
  const h=HEAD+Math.max(...js.map(l=>l.length))*ROW+10;y-=h;
  fila.forEach((g,k)=>{const x=M+k*(cw+GAP),c=(i+k)%2?RO:AZ;
   o.push(`1 1 1 rg 0.86 0.88 0.92 RG 0.8 w ${rr(x,y,cw,h,10)} B`);
   o.push(`${col(c)} rg ${rr(x,y+h-HEAD,cw,HEAD,10,1)} f`);
   const gl='GRUPO '+g.g,bw=tw(gl,12)+18;
   o.push(`${mix(c,0.2)} rg ${rr(x+9,y+h-HEAD+7,bw,28,7)} f`);
   T(x+18,y+h-HEAD+16.5,gl,12,1,'1 1 1');
   const v=f(g.ref,2),u=' m/s';
   T(x+cw-12-tw(u,9),y+h-HEAD+11,u,9,1,'1 1 1');
   T(x+cw-12-tw(u,9)-tw(v,17),y+h-HEAD+11,v,17,1,'1 1 1');
   T(x+cw-12-tw('VFA REF.',7),y+h-HEAD+30,'VFA REF.',7,1,'0.9 0.92 1');
   js[k].forEach((j,n)=>{const ly=y+h-HEAD-ROW*(n+1)+1,t=mmss(j.s);
    T(x+12,ly,j.n.length>26?j.n.slice(0,25)+'…':j.n,9.5,0);
    T(x+cw-12-tw(t,9.5),ly,t,9.5,1,'0.122 0.31 0.69');
    if(n<js[k].length-1)o.push(`0.9 0.91 0.94 RG 0.5 w ${x+12} ${ly-5} m ${x+cw-12} ${ly-5} l S`);
   });
  });
  y-=GAP+4;
 }
 const hoy=new Date();T(M,18,'Generado el '+hoy.toLocaleDateString('es-AR')+' desde la planilla PLANIFICACIÓN DE RESISTENCIA',8,0,'0.45 0.48 0.55');
 const cs=o.join('\n'),objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>`,
  `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
 let s='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';const off=[];
 objs.forEach((b,i)=>{off.push(s.length);s+=`${i+1} 0 obj\n${b}\nendobj\n`});
 const x=s.length;s+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;
 /* WinAnsi: '…' y '·' fuera de latin1 básico */
 const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);u[i]=c===0x2026?0x85:c<256?c:63}
 return u;
};
/* el '…' ocupa 1 byte en el PDF pero 1 char en JS: las longitudes coinciden */
const dl=window.claude&&typeof window.claude.use==='function'?window.claude.use('downloads').catch(()=>null):Promise.resolve(null);
window.resDescargar=async function(btn){
 const u=window.resPDF();if(!u)return;
 const R=window.RES,name='grupos-resistencia'+(R.test?'-'+R.test.replace(/\//g,'-'):'')+'.pdf';
 const d=await Promise.race([dl,new Promise(r=>setTimeout(()=>r(null),1500))]);
 if(d){try{await d.save({filename:name,data:u});}catch(e){if(btn&&e&&e.code!=='declined'){btn.textContent='No se pudo descargar';setTimeout(()=>btn.textContent='Descargar PDF',2500)}}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));a.download=name;document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
};
})();
