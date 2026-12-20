import { getStore } from '@netlify/blobs';
import crypto from 'node:crypto';
const K=process.env.TT_CLIENT_KEY||'sbawblcv8z75f061b3', S=process.env.TT_CLIENT_SECRET||'';
const derive=n=>crypto.createHmac('sha256',S).update(n).digest('hex');
const SS=process.env.SESSION_SECRET||derive('session'), ADMIN=process.env.ADMIN_KEY||(S&&derive('admin'));
const BASE='https://hgw-uploader.netlify.app', REDIR=BASE+'/api/tiktok/callback', API='https://open.tiktokapis.com/v2';
const json=(d,s=200,h={})=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json','cache-control':'no-store',...h}});
const sign=v=>v+'.'+crypto.createHmac('sha256',SS).update(v).digest('base64url');
const unsign=c=>{if(!c)return null;const i=c.lastIndexOf('.');const v=c.slice(0,i);return c===sign(v)?v:null};
const cookie=(req,n)=>(req.headers.get('cookie')||'').split(/; */).map(x=>x.split('=')).find(x=>x[0]===n)?.slice(1).join('=');
const store=()=>getStore('tiktok');
async function tokenReq(body){const r=await fetch(API+'/oauth/token/',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_key:K,client_secret:S,...body})});return r.json()}
async function access(oid){const t=await store().get(oid,{type:'json'});if(!t)return null;
 if(Date.now()<t.exp-60000)return t.access_token;
 const n=await tokenReq({grant_type:'refresh_token',refresh_token:t.refresh_token});if(!n.access_token)return null;
 const u={...t,...n,exp:Date.now()+n.expires_in*1000};await store().setJSON(oid,u);return u.access_token}
const tt=async(tok,path,body)=>{const r=await fetch(API+path,{method:body?'POST':'GET',headers:{authorization:'Bearer '+tok,'content-type':'application/json; charset=UTF-8'},body:body&&JSON.stringify(body)});return r.json()};
export default async (req)=>{
 if(!K||!S)return new Response('The uploader is being configured. Please try again shortly.',{status:503});
 const u=new URL(req.url), p=u.pathname.replace('/api/tiktok/','');
 if(p==='login'){const st=crypto.randomBytes(16).toString('hex');
  const q=new URLSearchParams({client_key:K,scope:'user.info.basic,video.publish,video.upload',response_type:'code',redirect_uri:REDIR,state:st});
  return new Response(null,{status:302,headers:{location:'https://www.tiktok.com/v2/auth/authorize/?'+q,'set-cookie':`tts=${sign(st)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`}})}
 if(p==='callback'){const st=unsign(cookie(req,'tts'));
  if(!st||st!==u.searchParams.get('state'))return new Response('Sign-in expired, please try again.',{status:400});
  if(u.searchParams.get('error'))return new Response(null,{status:302,headers:{location:'/app/'}});
  const t=await tokenReq({code:u.searchParams.get('code'),grant_type:'authorization_code',redirect_uri:REDIR});
  if(!t.open_id)return new Response('TikTok sign-in failed.',{status:400});
  await store().setJSON(t.open_id,{...t,exp:Date.now()+t.expires_in*1000});
  return new Response(null,{status:302,headers:{location:'/app/','set-cookie':`ttu=${sign(t.open_id)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`}})}
 if(p==='token'){ // owner's automation: fresh access token for a stored account
  if(!ADMIN||req.headers.get('x-admin-key')!==ADMIN)return json({error:'forbidden'},403);
  const oid=u.searchParams.get('open_id');const a=oid&&await access(oid);return a?json({access_token:a}):json({error:'not connected'},404)}
 if(p==='accounts'){if(!ADMIN||req.headers.get('x-admin-key')!==ADMIN)return json({error:'forbidden'},403);
  const {blobs}=await store().list();return json(blobs.map(b=>b.key))}
 const oid=unsign(cookie(req,'ttu'));const tok=oid&&await access(oid);
 if(!tok)return json({error:'not signed in'},401);
 if(p==='logout'){await store().delete(oid);return json({ok:1},200,{'set-cookie':'ttu=; Path=/; Max-Age=0'})}
 if(p==='me'){const a=await tt(tok,'/user/info/?fields=open_id,avatar_url,display_name');const c=await tt(tok,'/post/publish/creator_info/query/',{});
  return json({...(a.data?.user||{}),...(c.data||{})})}
 if(p==='post'&&req.method==='POST'){const b=await req.json();
  const eps=await (await fetch(BASE+'/media/episodes.json')).json();const e=eps.find(x=>x.id===b.id);if(!e)return json({error:'unknown episode'},400);
  const source_info={source:'PULL_FROM_URL',video_url:BASE+e.file};
  const r=b.mode==='draft'?await tt(tok,'/post/publish/inbox/video/init/',{source_info})
   :await tt(tok,'/post/publish/video/init/',{post_info:{title:String(b.title||'').slice(0,2200),privacy_level:b.privacy_level,disable_comment:!!b.disable_comment,disable_duet:!!b.disable_duet,disable_stitch:!!b.disable_stitch,brand_content_toggle:!!b.brand_content_toggle,brand_organic_toggle:!!b.brand_organic_toggle},source_info});
  if(r.error?.code&&r.error.code!=='ok')return json({error:r.error.message||r.error.code},400);return json(r.data)}
 if(p==='status'){const r=await tt(tok,'/post/publish/status/fetch/',{publish_id:u.searchParams.get('id')});return json(r.data||{error:r.error?.message})}
 return json({error:'not found'},404)};
export const config={path:'/api/tiktok/*'};
