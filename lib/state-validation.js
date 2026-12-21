// Shared server validation: bounded values only; authenticated user identity never comes from JSON.
const profiles=new Set(['e','g','f']);
const titleIds=new Set(['last-light','forest','red-horizon','blue-note','north','forgotten','seaside','after-dark','ocean']);
const planIds=new Set(['free','basic','plus','ultra']);
const types=new Set(['Film','Dizi','Belgesel']);
const object=(x)=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const str=(x,n)=>typeof x==='string'&&x.trim().length>0&&x.length<=n;
const number=(x,min,max)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;
export const MAX_BODY=64*1024;
export function validatePreference(key,value){
  if(typeof key!=='string'||key.length>60) return false;
  if(key==='profile')return profiles.has(value);
  if(key==='plan')return object(value)&&planIds.has(value.id)&&number(value.updated,0,Date.now()+86400000)&&Object.keys(value).every(k=>['id','updated'].includes(k));
  if(key==='studio:drafts'){
    return Array.isArray(value)&&value.length<=30&&new Set(value.map(x=>x?.id)).size===value.length&&value.every(d=>
      object(d)&&typeof d.id==='string'&&/^[a-z0-9-]{1,64}$/.test(d.id)&&str(d.title,80)&&types.has(d.kind)&&str(d.genre,40)&&str(d.description,500)&&str(d.duration,30)&&['draft','review'].includes(d.status)&&number(d.updated,0,Date.now()+86400000)&&Object.keys(d).every(k=>['id','title','kind','genre','description','duration','status','updated'].includes(k)));
  }
  const [p,field,...rest]=key.split(':');
  if(!profiles.has(p)||rest.length)return false;
  if(field==='autoplay')return typeof value==='boolean';
  if(field==='list')return Array.isArray(value)&&value.length<=titleIds.size&&new Set(value).size===value.length&&value.every(x=>titleIds.has(x));
  if(field==='history')return object(value)&&Object.keys(value).length<=titleIds.size&&Object.entries(value).every(([id,h])=>titleIds.has(id)&&object(h)&&number(h.time,0,86400)&&Number.isInteger(h.percent)&&number(h.percent,0,100)&&number(h.updated,0,Date.now()+86400000)&&Object.keys(h).every(k=>['time','percent','updated'].includes(k)));
  return false;
}

export function validateUpdate(body){
  return object(body)&&Object.keys(body).every(k=>['key','value'].includes(k))&&validatePreference(body.key,body.value);
}

export function parseStoredRows(rows){
  const result=Object.create(null);
  for(const row of rows){
    try{const value=JSON.parse(row.value);if(validatePreference(row.key,value))result[row.key]=value}catch{}
  }
  return result;
}
