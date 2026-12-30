const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const PORT=process.env.PORT||8080,page=path.join(__dirname,'index.html');
const server=http.createServer((req,res)=>{const u=req.url.split('?')[0];if(u!='/'&&u!='/index.html'){res.writeHead(404);return res.end()}
res.writeHead(200,{'content-type':'text/html; charset=utf-8'});fs.createReadStream(page).pipe(res)});
const wss=new WebSocketServer({server,path:'/ws',maxPayload:2048}),rooms=new Map();let next=1;
const clean=(v,n)=>String(v??'').replace(/[^\p{L}\p{N} _-]/gu,'').trim().slice(0,n),num=v=>Number.isFinite(v)?v:0,int=(v,m)=>Number.isInteger(v)&&v>=0&&v<m?v:0;
const send=(ws,o)=>ws.readyState==1&&ws.send(JSON.stringify(o));
function leave(ws){const r=rooms.get(ws.room);if(!r)return;r.delete(ws);if(!r.size)rooms.delete(ws.room);ws.room=null}
wss.on('connection',ws=>{ws.alive=true;ws.on('pong',()=>ws.alive=true);ws.on('close',()=>leave(ws));ws.on('error',()=>{});
ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}if(!m)return;
if(m.t=='list')return send(ws,{t:'list',rooms:[...rooms].map(([c,r])=>[c,r.size])});
if(m.t=='join'){leave(ws);const code=clean(m.room,8).toUpperCase()||'ESZT';let r=rooms.get(code);if(!r)rooms.set(code,r=new Set());if(r.size>=8)return send(ws,{t:'err',msg:'A szoba megtelt.'});
const id=next++;ws.room=code;ws.p={id,name:clean(m.name,16)||'Sofőr '+id,car:int(m.car,4),color:int(m.color,6),x:0,z:0,h:0,v:0,seat:-1,cup:''};r.add(ws);return send(ws,{t:'joined',id,room:code})}
if(m.t=='s'&&ws.room){const p=ws.p;p.x=num(m.x);p.z=num(m.z);p.h=num(m.h);p.v=num(m.v);p.cup=/^#[0-9a-f]{6}$/i.test(m.cup)?m.cup:'';
if(!m.inside)p.seat=-1;else if(p.seat<0){const used=new Set([...rooms.get(ws.room)].map(c=>c.p.seat));let s=0;while(used.has(s))s++;p.seat=s}}})});
setInterval(()=>{for(const r of rooms.values()){const players=[...r].map(c=>c.p);for(const c of r)send(c,{t:'state',players})}},80);
setInterval(()=>{for(const ws of wss.clients){if(!ws.alive){ws.terminate();continue}ws.alive=false;ws.ping()}},15000);
server.listen(PORT,()=>console.log('Fut: http://localhost:'+PORT));
