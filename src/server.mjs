import {createServer} from 'node:http';
import {readFileSync,writeFileSync,mkdirSync,existsSync,renameSync} from 'node:fs';
import {dirname,resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomUUID} from 'node:crypto';
import {seed} from './seed.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css','/icon.svg':'icon.svg'};
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
function error(status,message){throw Object.assign(new Error(message),{status});}
async function body(req){let s='';for await(const chunk of req){s+=chunk;if(s.length>1_600_000)error(413,'İstek çok büyük.');}try{return JSON.parse(s||'{}')}catch{error(400,'Geçersiz JSON.');}}
export function makeServer({dbPath=resolve(root,'data/state.json')}={}){
 let db=existsSync(dbPath)?JSON.parse(readFileSync(dbPath,'utf8')):seed();
 const subscribers=new Set();
 const persist=()=>{mkdirSync(dirname(dbPath),{recursive:true});writeFileSync(dbPath+'.tmp',JSON.stringify(db,null,2));renameSync(dbPath+'.tmp',dbPath)};
 const publish=()=>{persist();for(const res of subscribers)res.write('data: update\n\n')};
 const snapshot=user=>({people:db.people,conversations:db.conversations.filter(c=>c.members.includes(user)),stories:db.stories.filter(s=>Date.now()-new Date(s.created)<86400000),settings:db.settings[user]||{},user});
 const server=createServer(async(req,res)=>{
  const reply=(code,data)=>{res.writeHead(code,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});res.end(JSON.stringify(data))};
  try{
   const url=new URL(req.url,'http://localhost'), path=url.pathname;
   if(files[path]&&req.method==='GET'){const fd=files[path];res.writeHead(200,{'content-type':mime[extname(fd)],'cache-control':'no-store','x-content-type-options':'nosniff','content-security-policy':"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"});res.end(readFileSync(resolve(root,'public',fd)));return}
   const user=url.searchParams.get('user')||'me';
   if(!db.people.some(p=>p.id===user))error(401,'Bilinmeyen kullanıcı.');
   if(path==='/api/events'&&req.method==='GET'){
    res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache','Connection':'keep-alive'});res.write('data: connected\n\n');subscribers.add(res);
    const heartbeat=setInterval(()=>res.write(': heartbeat\n\n'),15000);res.on('close',()=>{clearInterval(heartbeat);subscribers.delete(res)});return;
   }
   if(path==='/api/state'&&req.method==='GET')return reply(200,snapshot(user));
   if(req.method!=='POST')return reply(404,{error:'Bulunamadı.'});
   const data=await body(req);
   if(path==='/api/messages'){
    const c=db.conversations.find(c=>c.id===data.conversation&&c.members.includes(user));if(!c)error(404,'Sohbet bulunamadı.');
    const text=typeof data.text==='string'?data.text.trim():'';
    if(text.length>4000)error(400,'Mesaj en fazla 4000 karakter olabilir.');
    let attachment;
    if(data.attachment){const a=data.attachment;if(typeof a.name!=='string'||a.name.length>180||typeof a.data!=='string'||a.data.length>1400000||!/^data:[^;,]*;base64,[A-Za-z0-9+/=]+$/.test(a.data))error(400,'Geçersiz dosya.');attachment={name:a.name,data:a.data};}
    if(!text&&!attachment)error(400,'Boş mesaj gönderilemez.');
    const message={id:randomUUID(),sender:user,text,time:new Date().toISOString(),...(attachment?{attachment}:{})};c.messages.push(message);c.unread[user]=0;for(const member of c.members)if(member!==user)c.unread[member]=(c.unread[member]||0)+1;publish();return reply(201,message)
   }
   if(path==='/api/read'){const c=db.conversations.find(c=>c.id===data.conversation&&c.members.includes(user));if(!c)error(404,'Sohbet bulunamadı.');if(c.unread[user]){c.unread[user]=0;publish()}return reply(200,{ok:true})}
   if(path==='/api/conversations'){
    const members=[...new Set([user,...(Array.isArray(data.members)?data.members:[])])];if(members.length<2||members.some(m=>!db.people.some(p=>p.id===m)))error(400,'Geçerli kişi seçin.');
    const group=members.length>2, name=typeof data.name==='string'?data.name.trim().slice(0,60):'';if(group&&!name)error(400,'Grup adı gereklidir.');
    let c=!group&&db.conversations.find(c=>c.members.length===2&&members.every(m=>c.members.includes(m)));if(!c){c={id:randomUUID(),members,unread:{},messages:[],...(group?{name,initials:name.slice(0,2).toUpperCase(),color:'#7663d8'}:{})};db.conversations.push(c);publish()}return reply(200,c)
   }
   if(path==='/api/stories'){const text=typeof data.text==='string'?data.text.trim().slice(0,200):'';if(!text)error(400,'Durum metni gereklidir.');const story={id:randomUUID(),owner:user,text,color:'#615ad1',created:new Date().toISOString()};db.stories.push(story);publish();return reply(201,story)}
   if(path==='/api/settings'){const prev=db.settings[user]||{};db.settings[user]={...prev,...(typeof data.name==='string'&&data.name.trim()?{name:data.name.trim().slice(0,60)}:{}),...(typeof data.status==='string'?{status:data.status.slice(0,120)}:{})};publish();return reply(200,db.settings[user])}
   return reply(404,{error:'Bulunamadı.'})
  }catch(e){return reply(e.status||500,{error:e.status?e.message:'Sunucu hatası.'})}
 });
 return server;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){const port=Number(process.env.PORT||4173);makeServer({dbPath:process.env.KONVAYRO_DB||undefined}).listen(port,'127.0.0.1',()=>console.log('KONVAYRO → http://127.0.0.1:'+port))}
