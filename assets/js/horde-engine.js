const BASE="https://oai.aihorde.net/v1";
const KEY_NAME="crispeia_horde_key";
const MODEL_NAME="crispeia_horde_model";
const TIMEOUT_MS=45000;

function request(url,options={}){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),TIMEOUT_MS);
 return fetch(url,{...options,signal:controller.signal}).catch(error=>{
  if(error.name==="AbortError")throw new Error("O AI Horde demorou mais de 45 segundos para responder. Tente novamente ou escolha outro modelo.");
  throw new Error("Não foi possível conectar ao AI Horde. Verifique sua internet e tente novamente.");
 }).finally(()=>clearTimeout(timer));
}
export function getHordeKey(){return localStorage.getItem(KEY_NAME)||""}
export function setHordeKey(value){if(value.trim())localStorage.setItem(KEY_NAME,value.trim());else localStorage.removeItem(KEY_NAME)}
export function getHordeModel(){return localStorage.getItem(MODEL_NAME)||""}
export function setHordeModel(value){localStorage.setItem(MODEL_NAME,value)}
export async function listHordeModels(){
 const response=await request(BASE+"/models");
 if(!response.ok)throw new Error("O AI Horde não conseguiu listar os modelos agora ("+response.status+").");
 const payload=await response.json();
 const models=(payload.data||[]).filter(m=>m.id&&(m.x_horde?.workers??0)>0);
 models.sort((a,b)=>a.id.localeCompare(b.id));
 return models;
}
export async function askHorde(messages){
 const models=await listHordeModels();
 if(!models.length)throw new Error("Nenhum modelo está disponível no AI Horde neste momento. Tente novamente mais tarde.");
 let model=getHordeModel();
 if(!models.some(m=>m.id===model)){model=models[0].id;setHordeModel(model)}
 const key=getHordeKey();
 const headers={"Content-Type":"application/json","X-Title":"Crispeia"};
 if(key)headers.Authorization="Bearer "+key;
 const response=await request(BASE+"/chat/completions",{method:"POST",headers,body:JSON.stringify({model,messages,max_tokens:512,temperature:.75,horde:{include_reasoning:false}})});
 const raw=await response.text();
 let data={};
 try{data=raw?JSON.parse(raw):{}}catch{throw new Error("O AI Horde devolveu uma resposta inválida. Tente novamente.")}
 if(!response.ok)throw new Error(data?.error?.message||data?.message||"Falha no AI Horde ("+response.status+"). Tente novamente.");
 const answer=data?.choices?.[0]?.message?.content;
 if(typeof answer==="string"&&answer.trim())return answer.trim();
 if(data?.id||data?.task_id)throw new Error("O pedido foi recebido, mas o AI Horde ainda não entregou a resposta. Tente novamente em alguns instantes.");
 throw new Error("O modelo não retornou texto. Escolha outro modelo nas Configurações e tente novamente.");
}
