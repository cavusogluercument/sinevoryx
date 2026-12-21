export const MAX_FILE=12*1024*1024, MAX_TOTAL=60*1024*1024, MAX_COUNT=12, MAX_CAPTION=65536;
export const statuses={draft:'Taslak',review:'İncelemede',published:'Kişisel yayında'};
export const transition=(a,b)=>({draft:['review'],review:['draft','published'],published:['draft']}[a]||[]).includes(b);
export const validId=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
export function validate(title,filename,mime,bytes){
 if(typeof title!=='string'||!title.trim()||title.trim().length>100||/[\x00-\x1f]/.test(title))throw Error('Başlık 1–100 karakter olmalı.');
 if(typeof filename!=='string'||!filename||filename.length>150||/[\/\\\x00-\x1f]/.test(filename))throw Error('Geçersiz dosya adı.');
 if(!['video/mp4','video/webm'].includes(mime)||!Number.isInteger(bytes)||bytes<12||bytes>MAX_FILE)throw Error('MP4/WebM ve en fazla 12 MiB seç.');
 return {title:title.trim(),filename,mime,bytes};
}
export function signature(b,mime){return mime==='video/mp4'?b.length>=12&&String.fromCharCode(...b.slice(4,8))==='ftyp':mime==='video/webm'&&[26,69,223,163].every((n,i)=>b[i]===n)}
export function range(value,size){if(!value)return null;const m=/^bytes=(\d*)-(\d*)$/.exec(value);if(!m||(!m[1]&&!m[2])||size<1)throw Error('invalid_range');let start,end;if(!m[1]){const n=Number(m[2]);if(!Number.isSafeInteger(n)||n<1)throw Error('invalid_range');start=Math.max(0,size-n);end=size-1}else{start=Number(m[1]);end=m[2]?Number(m[2]):size-1;if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||end<start)throw Error('invalid_range');end=Math.min(end,size-1)}return {start,end,length:end-start+1}}
export function caption(raw){if(typeof raw!=='string'||new TextEncoder().encode(raw).length>MAX_CAPTION)throw Error('Altyazı en fazla 64 KiB olmalı.');let s=raw.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim();if(!s||s==='WEBVTT')return '';s=s.replace(/^WEBVTT[^\n]*\n+/,'');const ms=t=>{const m=/^(\d{2}):(\d{2}):(\d{2})[.,](\d{3})$/.exec(t);if(!m||+m[2]>59||+m[3]>59)throw Error('Geçersiz altyazı zamanı.');return (+m[1]*3600 + +m[2]*60 + +m[3])*1000 + +m[4]};return 'WEBVTT\n\n'+s.split(/\n{2,}/).map(block=>{let lines=block.split('\n');if(/^\d+$/.test(lines[0]))lines.shift();const p=lines.shift()?.split(' --> ');if(!p||p.length!==2||ms(p[1])<=ms(p[0])||!lines.length||/[<>]/.test(lines.join('')))throw Error('Geçersiz VTT/SRT altyazı satırı.');return p.map(t=>t.replace(',','.')).join(' --> ')+'\n'+lines.join('\n')}).join('\n\n')+'\n'}
export const stats=items=>({count:items.length,bytes:items.reduce((n,v)=>n+v.bytes,0),published:items.filter(v=>v.status==='published').length});
export const sizeText=n=>(n/1048576).toFixed(1)+' MiB';
