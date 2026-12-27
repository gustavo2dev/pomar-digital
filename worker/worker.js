// Cloudflare Worker: proxy seguro para a Gemini API.
// Configure GEMINI_API_KEY como Secret no painel da Cloudflare; nunca no GitHub.
function corsHeaders(origin, env) {
  const allowed = String(env.POMAR_ALLOWED_ORIGINS || "").split(",").map(value => value.trim()).filter(Boolean);
  if (!origin || !allowed.includes(origin)) return null;
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}
function response(data,status=200,headers={}){return new Response(JSON.stringify(data),{status,headers:{...headers,"Content-Type":"application/json; charset=utf-8"}})}
export default {
 async fetch(request, env) {
  const headers=corsHeaders(request.headers.get("Origin"),env);
  if(!headers) return response({error:"Origem não autorizada. Configure POMAR_ALLOWED_ORIGINS no Worker."},403);
  if(request.method==="OPTIONS") return new Response(null,{headers});
  if(request.method==="GET") return response({ok:true,service:"POMAR Gemini Worker",message:"Worker ativo."},200,headers);
  if(request.method!=="POST") return response({error:"Método não permitido."},405,headers);
  if(!env.GEMINI_API_KEY) return response({error:"A chave GEMINI_API_KEY ainda não foi configurada no Worker."},503,headers);
  try {
   const body=await request.json();
   const question=String(body.question||"").slice(0,2500);
   const context=JSON.stringify(body.context||{}).slice(0,5000);
   const parts=[{text:`Você é um assistente de observação botânica para um caderno de pomar familiar no Paraná, Brasil. Responda em português brasileiro simples, com cautela e sem afirmar diagnóstico definitivo. Use apenas as evidências fornecidas. Se faltar informação, diga o que precisa ser observado. Não prescreva agrotóxicos, doses ou misturas. Oriente confirmação com engenheiro agrônomo ou assistência técnica antes de tratamentos.\n\nFICHA RESUMIDA DA PLANTA E ATÉ CINCO REGISTROS RECENTES:\n${context}\n\nRELATO DO USUÁRIO:\n${question}\n\nOrganize a resposta em: 1) O que observo nas informações/foto; 2) Possíveis explicações (da mais plausível, sem certeza); 3) O que verificar agora; 4) Perguntas que ajudariam a entender; 5) Quando procurar assistência técnica. Seja objetivo e educativo.`}];
   if(body.image && typeof body.image==="string" && body.image.startsWith("data:image/")){
    const match=body.image.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
    if(match){parts.push({inline_data:{mime_type:match[1],data:match[2]}});}
   }
   const model=env.GEMINI_MODEL||"gemini-2.5-flash";
   const api=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{
    method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},
    body:JSON.stringify({contents:[{role:"user",parts}],generationConfig:{temperature:0.3,maxOutputTokens:850}})
   });
   const result=await api.json();
   if(!api.ok) return response({error:result.error?.message||"Erro retornado pela Gemini API."},api.status,headers);
   const text=result.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("\n")||"A IA não retornou texto.";
   return response({text,model},200,headers);
  } catch(e){return response({error:"Falha ao processar solicitação: "+e.message},500,headers)}
 }
};
