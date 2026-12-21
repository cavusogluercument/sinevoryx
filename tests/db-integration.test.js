import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {loadPreferences,storePreference} from '../lib/preference-store.js';
function fixture(){
 const sqlite=new DatabaseSync(':memory:');
 sqlite.exec(readFileSync(new URL('../drizzle/0000_robust_bushwacker.sql',import.meta.url),'utf8'));
 const db={prepare(sql){return {bind(...params){return {async all(){return {results:sqlite.prepare(sql).all(...params)}},async run(){return sqlite.prepare(sql).run(...params)}}}}}};
 return {db,sqlite};
}
test('actual SQLite schema persists and upserts validated values',async()=>{const {db,sqlite}=fixture();try{await storePreference(db,'user-a','e:list',['forest']);await storePreference(db,'user-a','e:list',['north']);const result=await loadPreferences(db,'user-a');assert.deepEqual(result['e:list'],['north']);assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM viewer_preferences').get().n,1)}finally{sqlite.close()}});
test('same key is isolated between account IDs and quotes are safe',async()=>{const {db,sqlite}=fixture();try{await storePreference(db,'user-a','profile','g');await storePreference(db,"user-b' OR 1=1 --",'profile','f');assert.equal((await loadPreferences(db,'user-a')).profile,'g');assert.equal((await loadPreferences(db,"user-b' OR 1=1 --")).profile,'f');assert.equal(Object.keys(await loadPreferences(db,'unrelated')).length,0)}finally{sqlite.close()}});
test('anonymous identity and invalid write rejected before SQL',async()=>{const {db,sqlite}=fixture();try{await assert.rejects(storePreference(db,'','profile','e'),/authentication_required/);await assert.rejects(loadPreferences(db,''),/authentication_required/);await assert.rejects(storePreference(db,'user-a','e:list',['unknown']),/invalid_preference/);assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM viewer_preferences').get().n,0)}finally{sqlite.close()}});
