// Browser cache for a private Site; signed-in state syncs to D1 per authenticated account.
const legacy='sinevoryx:';
const validKeys=['profile','plan','studio:drafts',...['e','g','f'].flatMap(p=>['list','history','autoplay'].map(k=>p+':'+k))];
const storageGet=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const storageSet=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
let account=null; // Do not hydrate a prior user's cache before identity is confirmed.
let status='connecting';
let connected=false;
let notify=()=>{};
let pending=Object.create(null);
let timer,flushing=false;
function prefix(){return account?.id?legacy+'account:'+account.id+':':legacy}
function readPending(){const data=storageGet(prefix()+'pending',{});return Object.assign(Object.create(null),data)}
pending=readPending();
function setStatus(next){if(status!==next){status=next;notify()}}
export function getSyncInfo(){return {status,account:account?.id?{name:account.name}:null,pending:Object.keys(pending).length}}
export function read(key,fallback){return storageGet(prefix()+key,fallback)}
export function write(key,value){
 if(!validKeys.includes(key))return;
 storageSet(prefix()+key,value);
 if(account?.id||connected){pending[key]=value;storageSet(prefix()+'pending',pending);schedule()}
}
function schedule(){clearTimeout(timer);timer=setTimeout(flush,1100)}
export async function flush(){
 if(!connected||flushing||!Object.keys(pending).length)return;
 flushing=true;setStatus('syncing');
 try{
  for(const key of Object.keys(pending)){
   const value=pending[key];
   const response=await fetch('/api/state',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,value}),cache:'no-store'});
   if(!response.ok)throw new Error('sync failed');
   if(pending[key]===value)delete pending[key];
   storageSet(prefix()+'pending',pending);
  }
  setStatus('synced');
 }catch{connected=false;setStatus('offline')}
 finally{flushing=false;if(connected&&Object.keys(pending).length)schedule()}
}
export async function connectSync(onChange){
 if(typeof onChange==='function')notify=onChange;
 setStatus('connecting');
 try{
  const response=await fetch('/api/state',{cache:'no-store'});
  if(response.status===401){account=null;connected=false;pending=readPending();setStatus('local');return false}
  if(!response.ok)throw new Error('unavailable');
  const remote=await response.json();
  if(typeof remote.account?.id!=='string'||!remote.values||typeof remote.values!=='object')throw new Error('invalid response');
  const first=!storageGet(legacy+'import-complete',false);
  const oldAccount=storageGet(legacy+'last-account',null);
  account=remote.account;storageSet(legacy+'last-account',account);
  pending=readPending();
  for(const key of validKeys){
   // Remote wins unless that key has a locally queued change.
   if(Object.hasOwn(pending,key))continue;
   if(Object.hasOwn(remote.values,key)){storageSet(prefix()+key,remote.values[key]);continue}
   if(first&&!oldAccount?.id){const value=storageGet(legacy+key,undefined);if(value!==undefined){storageSet(prefix()+key,value);pending[key]=value}}
  }
  storageSet(legacy+'import-complete',true);storageSet(prefix()+'pending',pending);
  connected=true;setStatus('synced');notify();if(Object.keys(pending).length)flush();return true;
 }catch{connected=false;setStatus('offline');return false}
}
window.addEventListener('online',()=>connectSync());
