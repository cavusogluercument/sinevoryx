import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../../chatgpt-auth";
import { MAX_BODY, validateUpdate } from "../../../lib/state-validation.js";
import { loadPreferences, storePreference } from "../../../lib/preference-store.js";
export const dynamic = "force-dynamic";
const reply = (value: unknown, status = 200) =>
  Response.json(value, {status, headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});

export async function GET() {
  const user = await getChatGPTUser();
  if (!user) return reply({error:"authentication_required"},401);
  if (!env.DB) return reply({error:"database_unavailable"},503);
  try {
    const values = await loadPreferences(env.DB,user.userId);
    return reply({values,account:{id:user.userId,name:user.fullName ?? "SINEVORYX İzleyicisi"}});
  } catch (error) {
    console.error("state read failed", error instanceof Error ? error.message : "unknown");
    return reply({error:"database_unavailable"},503);
  }
}

export async function PUT(request: Request) {
  const user=await getChatGPTUser();
  if (!user) return reply({error:"authentication_required"},401);
  if (!env.DB) return reply({error:"database_unavailable"},503);
  const source=request.headers.get("origin");
  if(source && source!==new URL(request.url).origin) return reply({error:"invalid_origin"},403);
  if(!request.headers.get("content-type")?.toLowerCase().includes("application/json"))return reply({error:"unsupported_media_type"},415);
  // Enforce the limit while reading; do not buffer an unbounded request.
  let raw = "";
  if (!request.body) return reply({error:"invalid_json"},400);
  const reader=request.body.getReader();const decoder=new TextDecoder();
  let size=0;
  try {
    for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX_BODY){await reader.cancel();return reply({error:"payload_too_large"},413)}raw+=decoder.decode(value,{stream:true})}
    raw+=decoder.decode();
  } catch {return reply({error:"invalid_json"},400)}
  let body;
  try{body=JSON.parse(raw)}catch{return reply({error:"invalid_json"},400)}
  if(!validateUpdate(body))return reply({error:"invalid_preference"},422);
  try{
    await storePreference(env.DB,user.userId,body.key,body.value);
    return reply({ok:true});
  }catch(error){
    console.error("state write failed", error instanceof Error?error.message:"unknown");
    return reply({error:"database_unavailable"},503);
  }
}
