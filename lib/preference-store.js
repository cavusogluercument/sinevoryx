import {parseStoredRows,validatePreference} from './state-validation.js';
export const READ_PREFERENCES_SQL='SELECT key, value FROM viewer_preferences WHERE user_id = ?';
export const UPSERT_PREFERENCE_SQL='INSERT INTO viewer_preferences(user_id,key,value,updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(user_id,key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at';
export async function loadPreferences(db,userId){
  if(typeof userId!=='string'||!userId)throw new Error('authentication_required');
  const rows=await db.prepare(READ_PREFERENCES_SQL).bind(userId).all();
  return parseStoredRows(rows.results);
}
export async function storePreference(db,userId,key,value){
  if(typeof userId!=='string'||!userId)throw new Error('authentication_required');
  if(!validatePreference(key,value))throw new Error('invalid_preference');
  await db.prepare(UPSERT_PREFERENCE_SQL).bind(userId,key,JSON.stringify(value),Date.now()).run();
}
