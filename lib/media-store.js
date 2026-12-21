import {MAX_COUNT,MAX_TOTAL,transition,validId} from '../public/media-rules.js';
const bind=(db,sql,...p)=>db.prepare(sql).bind(...p);
const owner=id=>{if(!id)throw Error('authentication_required');return id};
const cols='id,title,filename,mime,bytes,status,caption,created';
export async function listMedia(db,user){return (await bind(db,'SELECT '+cols+' FROM media_items WHERE user_id=? ORDER BY created DESC',owner(user)).all()).results}
export async function getMedia(db,user,id){return validId(id)?await bind(db,'SELECT '+cols+' FROM media_items WHERE user_id=? AND id=?',owner(user),id).first():null}
export async function insertMedia(db,user,m){return (await bind(db,`INSERT INTO media_items(id,user_id,title,filename,mime,bytes,status,created) SELECT ?,?,?,?,?,?,'draft',? WHERE (SELECT COUNT(*) FROM media_items WHERE user_id=?) < ? AND (SELECT COALESCE(SUM(bytes),0) FROM media_items WHERE user_id=?)+?<=?`,m.id,owner(user),m.title,m.filename,m.mime,m.bytes,m.created,user,MAX_COUNT,user,m.bytes,MAX_TOTAL).run()).meta.changes===1}
export async function statusMedia(db,user,id,from,to){return transition(from,to)&&(await bind(db,'UPDATE media_items SET status=? WHERE user_id=? AND id=? AND status=?',to,owner(user),id,from).run()).meta.changes===1}
export async function captionMedia(db,user,id,text){return (await bind(db,'UPDATE media_items SET caption=? WHERE user_id=? AND id=?',text||null,owner(user),id).run()).meta.changes===1}
export async function deleteMedia(db,user,id){return (await bind(db,'DELETE FROM media_items WHERE user_id=? AND id=?',owner(user),id).run()).meta.changes===1}
export function metadata({caption,...m}){return {...m,hasCaption:!!caption}}
