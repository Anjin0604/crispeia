const BASE="https://oai.aihorde.net/v1";
const KEY_NAME="crispeia_horde_key";
const MODEL_NAME="crispeia_horde_model";
export function getHordeKey(){return localStorage.getItem(KEY_NAME)||""}
export function setHordeKey(value){if(value.trim())localStorage.setItem(KEY_NAME,value.trim());else localStorage.removeItem(KEY_NAME)}
export function getHordeModel(){return localStorage.getItem(MODEL_NAME)||""}
export function setHordeModel(value){localStorage.setItem(MODEL_NAME,value)}
export async function listHordeModels(){
 const response=await fetch(BASE+"/models");
 if(!response.ok)throw new Error("O AI Horde não conseguiu listar os modelos agora ("+response.status+").");
 const payload=await response.json();
 const models=(payload.data||[]).filter(m=>m.id&&(m.x_horde?.workers??0)>0);
 models.sort((a,b)=>{const score=x=>/uncensored|abliterated|heretic|dolphin/i.test(x.id)?0:1;return score(a)-score(b)||a.id.localeCompare(b.id)});
 return models;
}
export async function askHorde(messages){
 const models=await listHordeModels();
 if(!models.length)throw new Error("Nenhum modelo de conversa está disponível no AI Horde neste momento.");
 let model=getHordeModel();
 if(!models.some(m=>m.id===model)){model=models[0].id;setHordeModel(model)}
 const key=getHordeKey();
 const headers={"Content-Type":"application/json","X-Title":"Crispeia"};
 if(key)headers.Authorization="Bearer "+key;
 const response=await fetch(BASE+"/chat/completions",{method:"POST",headers,body:JSON.stringify({model,messages,max_tokens:512,temperature:.75,horde:{include_reasoning:false}})});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(data?.error?.message||data?.message||"Falha no AI Horde ("+response.status+"). Tente outro modelo ou aguarde a fila.");
 const answer=data?.choices?.[0]?.message?.content;
 if(!answer)throw new Error("O modelo respondeu sem texto. Tente novamente.");
 return answer;
}
