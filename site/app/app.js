const $=id=>document.getElementById(id);let me=null,ep=null,eps=[];
const PL={PUBLIC_TO_EVERYONE:'Everyone',MUTUAL_FOLLOW_FRIENDS:'Friends',FOLLOWER_OF_CREATOR:'Followers',SELF_ONLY:'Only me'};
async function j(u,o){const r=await fetch(u,o);const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||r.statusText);return d}
function msg(t,c){$('msg').className='note '+(c||'');$('msg').innerHTML=t}
function ready(){const ok=ep&&$('pl').value&&!(($('cc').checked)&&!$('yb').checked&&!$('bc').checked);$('post').disabled=!ok;$('draft').disabled=!ep;
 const yb=$('yb').checked,bc=$('bc').checked;
 $('ccnote').textContent=bc?"Your photo/video will be labeled as 'Paid partnership'":yb?"Your photo/video will be labeled as 'Promotional content'":'You need to indicate if your content promotes yourself, a third party, or both.';
 const o=[...$('pl').options].find(x=>x.value==='SELF_ONLY');if(o){o.disabled=bc;o.title=bc?'Branded content visibility cannot be set to private.':''}if(bc&&$('pl').value==='SELF_ONLY')$('pl').value='';
 $('consent').innerHTML=bc?"By posting, you agree to TikTok's <a href='https://www.tiktok.com/legal/page/global/bc-policy/en' target=_blank>Branded Content Policy</a> and <a href='https://www.tiktok.com/legal/page/global/music-usage-confirmation/en' target=_blank>Music Usage Confirmation</a>.":"By posting, you agree to TikTok's <a href='https://www.tiktok.com/legal/page/global/music-usage-confirmation/en' target=_blank>Music Usage Confirmation</a>."}
async function init(){
 try{me=await j('/api/tiktok/me')}catch(e){return}
 $('out').classList.add('hide');$('in').classList.remove('hide');
 $('av').src=me.avatar_url||'/logo.png';$('nm').textContent=me.creator_nickname||me.display_name;
 for(const p of me.privacy_level_options||[]){const o=document.createElement('option');o.value=p;o.textContent=PL[p]||p;$('pl').appendChild(o)}
 [['cm','comment_disabled'],['du','duet_disabled'],['st','stitch_disabled']].forEach(([id,k])=>{if(me[k]){$(id).disabled=true;$(id).parentNode.title='Turned off in your TikTok settings'}});
 eps=await j('/media/episodes.json');
 $('eps').innerHTML=eps.map((e,i)=>`<div class="ep" data-i="${i}"><video src="${e.file}" muted playsinline controls preload="metadata"></video><b>${e.show}</b><span class="muted">${e.caption.split('#')[0]}</span></div>`).join('');
 document.querySelectorAll('.ep').forEach(d=>d.onclick=()=>{document.querySelectorAll('.ep').forEach(x=>x.classList.remove('sel'));d.classList.add('sel');ep=eps[+d.dataset.i];$('cap').value=ep.caption;
  const v=d.querySelector('video');if(me.max_video_post_duration_sec&&v.duration>me.max_video_post_duration_sec)msg('This video is longer than your account allows ('+me.max_video_post_duration_sec+'s).','err');ready()});
 ['pl','cc','yb','bc'].forEach(id=>$(id).onchange=()=>{$('ccbox').classList.toggle('hide',!$('cc').checked);ready()});
 $('dc').onclick=async()=>{await fetch('/api/tiktok/logout',{method:'POST'});location.reload()};
 const go=async mode=>{$('post').disabled=$('draft').disabled=true;msg('Sending the video to TikTok…');
  try{const r=await j('/api/tiktok/post',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({mode,id:ep.id,title:$('cap').value,privacy_level:$('pl').value,disable_comment:!$('cm').checked,disable_duet:!$('du').checked,disable_stitch:!$('st').checked,brand_organic_toggle:$('cc').checked&&$('yb').checked,brand_content_toggle:$('cc').checked&&$('bc').checked})});
   msg(mode==='draft'?'Sent. Open TikTok and check your inbox notifications to finish the post.':'Uploaded. TikTok is processing your video; it may take a few minutes to appear on your profile.','ok');poll(r.publish_id)}
  catch(e){msg('TikTok returned an error: '+e.message,'err');ready()}};
 $('post').onclick=()=>go('direct');$('draft').onclick=()=>go('draft');ready()}
async function poll(id){for(let i=0;i<20;i++){await new Promise(r=>setTimeout(r,4000));try{const s=await j('/api/tiktok/status?id='+encodeURIComponent(id));msg('Status: '+s.status+(s.fail_reason?' – '+s.fail_reason:''),s.status==='FAILED'?'err':'ok');if(['PUBLISH_COMPLETE','FAILED','SEND_TO_USER_INBOX'].includes(s.status))return}catch(e){}}}
init();
