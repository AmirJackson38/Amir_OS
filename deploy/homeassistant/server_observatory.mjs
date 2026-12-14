import http from 'node:http';
import net from 'node:net';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.dirname(new URL(import.meta.url).pathname);
const inventory=JSON.parse(await fs.readFile(path.join(root,'inventory.json'),'utf8'));
let status={updatedAt:null,devices:[],hosts:[],error:'Starting'},busy=false;
const cache=new Map();
async function cached(key,ttl,fn){const prev=cache.get(key);if(prev&&Date.now()-prev.time<ttl)return prev.data;try{const data=await fn();cache.set(key,{time:Date.now(),data});return data;}catch(e){if(prev)return {...prev.data,stale:true};throw e;}}
async function external(url){const r=await fetch(url,{signal:AbortSignal.timeout(8000),headers:{'User-Agent':'Amir-Homelab-Dashboard/1.0'}});if(!r.ok)throw Error(`Upstream HTTP ${r.status}`);return r;}
function tcp(ip,port){return new Promise(resolve=>{const start=Date.now();const socket=net.connect({host:ip,port});let done=false;const end=ok=>{if(done)return;done=true;socket.destroy();resolve(ok?Date.now()-start:null);};socket.setTimeout(700,()=>end(false));socket.on('connect',()=>end(true));socket.on('error',()=>end(false));});}
function docker(){return new Promise((resolve,reject)=>{const r=http.get({socketPath:'/var/run/docker.sock',path:'/containers/json?all=1',timeout:4000},res=>{let body='';res.on('data',d=>body+=d);res.on('end',()=>{try{if(res.statusCode!==200)throw Error('Docker HTTP '+res.statusCode);resolve(JSON.parse(body).map(c=>({name:c.Names[0].replace(/^\//,''),state:c.State,status:c.Status,image:c.Image})));}catch(e){reject(e);}});});r.on('timeout',()=>r.destroy(Error('Docker timeout')));r.on('error',reject);});}
async function refresh(){if(busy)return;busy=true;try{
 const devices=await Promise.all(inventory.devices.map(async d=>{const results=await Promise.all(d.ports.map(p=>tcp(d.ip,p)));const reachable=results.filter(x=>x!==null);return {...d,reachable:reachable.length>0,latency:reachable.length?Math.min(...reachable):null};}));
 let containers=[],error=null;try{containers=await docker();}catch(e){error=e.message;}
 status={updatedAt:new Date().toISOString(),devices,hosts:[{name:'Alarm · Media & Cloud',ip:'192.168.0.103',source:'Live Docker API',updatedAt:new Date().toISOString(),containers,error},{...inventory.tars,source:'SSH inventory snapshot · host reachability is live'}],discovered:inventory.discovered,discoveryAt:inventory.discoveryAt};
}finally{busy=false;}}
await refresh();setInterval(()=>refresh().catch(console.error),60000).unref();
const entity=s=>(s||'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&#8216;|&#8217;/g,"'").replace(/&#8220;|&#8221;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>');

const RSS_FEEDS=[
 {source:'Ars Technica',cat:'tech',url:'https://feeds.arstechnica.com/arstechnica/index'},
 {source:'The Verge',cat:'tech',url:'https://www.theverge.com/rss/index.xml'},
 {source:'BBC Tech',cat:'tech',url:'http://feeds.bbci.co.uk/news/technology/rss.xml'},
 {source:'LA Rams',cat:'rams',url:'https://www.turfshowtimes.com/rss/index.xml'},
 {source:'76ers',cat:'sixers',url:'https://www.libertyballers.com/rss/index.xml'},
 {source:'Yahoo NFL',cat:'sports',url:'https://sports.yahoo.com/nfl/rss.xml'},
 {source:'Yahoo NBA',cat:'sports',url:'https://sports.yahoo.com/nba/rss.xml'},
 {source:'Yahoo MLB',cat:'sports',url:'https://sports.yahoo.com/mlb/rss.xml'},
 {source:'Yahoo CFB',cat:'sports',url:'https://sports.yahoo.com/college-football/rss.xml'},
 {source:'CBS CBB',cat:'sports',url:'https://www.cbssports.com/rss/headlines/college-basketball/'},
 {source:'Yahoo WNBA',cat:'sports',url:'https://sports.yahoo.com/wnba/rss.xml'},
 {source:'SlashFilm',cat:'movies',url:'https://www.slashfilm.com/feed/'},
 {source:'Variety',cat:'movies',url:'https://variety.com/feed/'},
 {source:'Xbox Series X',cat:'gaming',url:'https://www.purexbox.com/feeds/latest'},
 {source:'GameSpot',cat:'gaming',url:'https://www.gamespot.com/feeds/mashup/'}
];

http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://localhost');let data;
 if(req.method!=='GET'){res.writeHead(405);return res.end();}
 if(url.pathname==='/api/status')data=status;
 else if(url.pathname==='/api/headlines'){
  data=await cached('news-rich-v2',900000,async()=>{
   const results=await Promise.allSettled(RSS_FEEDS.map(async f=>{
    const r=await external(f.url);
    const xml=await r.text();
    const items=[];
    const matches=[...xml.matchAll(/<(?:item|entry)[\s>]([\s\S]*?)<\/(?:item|entry)>/gi)].slice(0,4);
    for(const m of matches){
     const it=m[1];
     let title=it.match(/<title[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i)?.[1]||'';
     title=entity(title).trim().replace(/\s+/g,' ');
     let link=it.match(/<link[^>]*href=["']([^"']+)["']/i)?.[1]
           ||it.match(/<link[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/i)?.[1]||'';
     link=entity(link).trim();
     let date=it.match(/<(?:pubDate|published|updated)>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/(?:pubDate|published|updated)>/i)?.[1]||'';
     date=entity(date).trim();
     let desc=it.match(/<(?:description|summary)>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/(?:description|summary)>/i)?.[1]||'';
     let summary=entity(desc).replace(/<[^>]+>/g,'').trim().slice(0,280);
     let img=it.match(/<media:content[^>]+url=["'](https?:\/\/[^"']+)["']/i)?.[1]
          ||it.match(/<media:thumbnail[^>]+url=["'](https?:\/\/[^"']+)["']/i)?.[1]
          ||it.match(/<enclosure[^>]+url=["'](https?:\/\/[^"']+)["'][^>]*type=["']image/i)?.[1]
          ||it.match(/<enclosure[^>]*type=["']image[^"']*["'][^>]+url=["'](https?:\/\/[^"']+)["']/i)?.[1]
          ||it.match(/<enclosure[^>]+url=["'](https?:\/\/[^"']+)["']/i)?.[1]
          ||it.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i)?.[1];
     if(img)img=entity(img).trim();
     if(title&&link)items.push({title,url:link,date,summary,image:img||null,source:f.source,cat:f.cat});
    }
    return items;
   }));
   const items=[];
   for(const r of results){if(r.status==='fulfilled'&&r.value.length)items.push(...r.value);}
   if(!items.length)throw Error('No headlines reachable');
   return {items,updatedAt:new Date().toISOString()};
  });
  const filterCat=url.searchParams.get('cat');
  if(filterCat&&filterCat!=='all'&&data.items){
   data={items:data.items.filter(x=>x.cat===filterCat),updatedAt:data.updatedAt};
  }
 }
 else if(url.pathname==='/api/weather'){
  const lat=Number(url.searchParams.get('lat')),lon=Number(url.searchParams.get('lon'));
  if(!url.searchParams.has('lat')||!url.searchParams.has('lon')||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw Error('Valid location required');
  const key=`weather:${lat.toFixed(2)},${lon.toFixed(2)}`;
  data=await cached(key,900000,async()=>{
   const u=`https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(2)}&longitude=${lon.toFixed(2)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto&forecast_days=3`;
   return {...await(await external(u)).json(),updatedAt:new Date().toISOString()};
  });
  if(cache.size>100)for(const k of cache.keys()){if(k!=='news-rich-v2')cache.delete(k);if(cache.size<50)break;}
 }
 else if(url.pathname==='/api/radar'){
  data=await cached('radar-frames',300000,async()=>{
   const r=await external('https://api.rainviewer.com/public/weather-maps.json');
   const d=await r.json();
   const past=d.radar?.past||[];
   return {
    host:d.host||'https://tilecache.rainviewer.com',
    frames:past.slice(-6).map(x=>x.path),
    now:d.radar?.nowcast?.[0]?.path||null
   };
  });
 }
 else if(url.pathname==='/api/geocode'){
  const q=(url.searchParams.get('q')||'').trim().slice(0,80);
  if(q.length<2)throw Error('Enter a city');
  data=await cached('geo:'+q,3600000,async()=>await(await external('https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&name='+encodeURIComponent(q))).json());
 }
 else if(url.pathname==='/api/vitals'){
  data=await cached('pi-vitals',3000,async()=>{
   let cpuTemp=null;try{const t=await fs.readFile('/sys/class/thermal/thermal_zone0/temp','utf8');cpuTemp=Number((parseInt(t.trim(),10)/1000).toFixed(1));}catch{}
   let mem=null;try{const m=await fs.readFile('/proc/meminfo','utf8');const tot=parseInt(m.match(/MemTotal:\s+(\d+)/)?.[1]||'0',10);const av=parseInt(m.match(/MemAvailable:\s+(\d+)/)?.[1]||'0',10);const used=tot-av;mem={totalGb:Number((tot/1048576).toFixed(1)),usedGb:Number((used/1048576).toFixed(1)),availGb:Number((av/1048576).toFixed(1)),percent:Math.round((used/tot)*100)};}catch{}
   let load=[0,0,0];try{const l=await fs.readFile('/proc/loadavg','utf8');load=l.trim().split(/\s+/).slice(0,3).map(x=>Number(Number(x).toFixed(2)));}catch{}
   let uptime=0;try{const u=await fs.readFile('/proc/uptime','utf8');uptime=Math.floor(Number(u.trim().split(/\s+/)[0]));}catch{}
   const containers=status.hosts?.[0]?.containers||[];
   const running=containers.filter(c=>c.state==='running').length;

   let tars={name:'TARS Pi',ip:'192.168.0.104',status:'offline',uptime:0,servicesUp:0,servicesTotal:0,alerts:0,sha:'unknown',reachable:false};
   try{
     const tr=await fetch('http://192.168.0.104:8080/health',{signal:AbortSignal.timeout(2500)});
     if(tr.ok){
       const td=await tr.json();
       tars={
         name:'TARS Pi',
         ip:'192.168.0.104',
         status:td.status||'ok',
         uptime:td.uptime||0,
         servicesUp:(td.services||[]).filter(s=>s.status==='up').length,
         servicesTotal:(td.services||[]).length,
         alerts:td.alerts?.active||0,
         sha:td.deployment?.gitSha?td.deployment.gitSha.slice(0,7):'ad3f6f5',
         reachable:true
       };
     }
   }catch{}

   return {
     alarm:{name:'Alarm Pi',ip:'192.168.0.103',cpuTemp,mem,load,uptime,docker:{total:containers.length,running},containers},
     tars,
     updatedAt:new Date().toISOString()
   };
  });
 }
 else if(url.pathname==='/api/docker/restart'){
  const name=url.searchParams.get('name');
  if(!name)throw Error('Missing container name');
  data=await new Promise((resolve,reject)=>{
   const req=http.request({
     socketPath:'/var/run/docker.sock',
     path:`/containers/${encodeURIComponent(name)}/restart?t=5`,
     method:'POST',
     timeout:12000
   },res=>{
     let body='';res.on('data',d=>body+=d);
     res.on('end',()=>{
       if(res.statusCode>=200&&res.statusCode<300){
         resolve({ok:true,name,status:'restarted'});
         refresh().catch(console.error);
       }else{
         reject(Error(`Docker restart HTTP ${res.statusCode}: ${body}`));
       }
     });
   });
   req.on('error',reject);
   req.on('timeout',()=>req.destroy(Error('Docker restart timeout')));
   req.end();
  });
 }
 else if(url.pathname==='/api/gameday'){
  data=await cached('sports-gameday-v1',1800000,async()=>{
   const parseTeam=async(teamId,sport,league)=>{
    try{
     const r=await external(`https://site.api.espn.com/apis/site/v2/sports/${sport}/${league}/teams/${teamId}/schedule`);
     const d=await r.json();
     const now=Date.now();
     const upcoming=(d.events||[]).filter(e=>new Date(e.date).getTime()>=(now-4*3600*1000));
     if(!upcoming.length)return null;
     const ev=upcoming[0];
     const evDate=new Date(ev.date);
     const evMs=evDate.getTime();
     const isToday=Math.abs(evMs-now)<18*3600*1000&&evDate.getUTCDate()===new Date().getUTCDate();
     const isTomorrow=!isToday&&evMs>now&&(evMs-now)<36*3600*1000;
     return {name:ev.name,shortName:ev.shortName,date:ev.date,status:ev.competitions?.[0]?.status?.type?.detail||'',isToday,isTomorrow};
    }catch{return null;}
   };
   const [rams,sixers]=await Promise.all([parseTeam(14,'football','nfl'),parseTeam(20,'basketball','nba')]);
   return {rams,sixers,updatedAt:new Date().toISOString()};
  });
 }
 else if(url.pathname==='/api/alerts'){
  data=await cached('weather-alerts',300000,async()=>{
   try{
    const r=await fetch('https://api.weather.gov/alerts/active?point=29.99,-95.52',{signal:AbortSignal.timeout(6000),headers:{'User-Agent':'Amir-Homelab-Dashboard/1.0'}});
    if(!r.ok)return {alerts:[]};
    const d=await r.json();
    const alerts=(d.features||[]).map(f=>({event:f.properties?.event,headline:f.properties?.headline,severity:f.properties?.severity,description:f.properties?.description?.slice(0,300)}));
    return {alerts,updatedAt:new Date().toISOString()};
   }catch{return {alerts:[]};}
  });
 }
 else if(url.pathname==='/api/calendar/study'){
  data=await cached('vault-study-calendar',10000,async()=>{
   try{
    const raw=await fs.readFile(path.join(root,'vault_study_data.json'),'utf8');
    return JSON.parse(raw);
   }catch{
    return {days:{},totalStudyMinutes:0,activeStudyDaysCount:0,totalNotesCount:0};
   }
  });
 }
 else if(url.pathname.startsWith('/api/camera/')){
  const file=path.basename(url.pathname);
  if(!/^[a-z0-9_-]+\.jpg$/i.test(file)){res.writeHead(400);return res.end('Invalid camera');}
  const haRes=await fetch('http://192.168.0.104:8123/local/blink-stills/'+file,{signal:AbortSignal.timeout(5000)});
  if(!haRes.ok){res.writeHead(haRes.status);return res.end();}
  const buf=Buffer.from(await haRes.arrayBuffer());
  res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'no-cache,must-revalidate','X-Content-Type-Options':'nosniff'});
  return res.end(buf);
 }
 else if(url.pathname.startsWith('/landscapes/')){
  const file=path.basename(url.pathname);
  if(!/^[a-z0-9_-]+\.jpg$/i.test(file)){res.writeHead(400);return res.end('Invalid image');}
  try{
   const body=await fs.readFile(path.join(root,'landscapes',file));
   res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'public,max-age=86400','X-Content-Type-Options':'nosniff'});
   return res.end(body);
  }catch{res.writeHead(404);return res.end('Not found');}
 }
 else{
  const files={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/style.css':'style.css','/cameras':'cameras.html','/cameras.html':'cameras.html'};
  const f=files[url.pathname];if(!f){res.writeHead(404);return res.end('Not found');}
  const body=await fs.readFile(path.join(root,f));
  res.writeHead(200,{
   'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html',
   'Cache-Control':'public,max-age=60',
   'X-Content-Type-Options':'nosniff',
   'Content-Security-Policy':"default-src 'self' https: data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' https: data:; connect-src 'self' https:; frame-ancestors http://192.168.0.103:7575 https://homelab.amirshomelab.duckdns.org"
  });
  return res.end(body);
 }
 res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data));
}catch(e){res.writeHead(502,{'Content-Type':'application/json'});res.end(JSON.stringify({error:e.message}));}}).listen(7576,'0.0.0.0');
