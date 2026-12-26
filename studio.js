const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s), annual=!!$('.year')
const logo='<a class="logo" href="./">nodra<span>.</span></a>'
$('header').innerHTML=logo+'<nav id="nav"><a href="./#work">Work</a><a href="./#expertise">Expertise</a><a href="partnerships.html" '+(annual?'aria-current="page"':'')+'>Annual partnerships</a></nav><button class="pill" data-brief>Start a project</button><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button>'
$('footer').innerHTML='<div class="label">Project enquiries</div><h2>What’s launching next<span>?</span></h2><button class="pill" data-brief="annual">Discuss an annual partnership</button> <button class="line" data-brief="single">Start a single project</button><div class="end">'+logo+'<a href="mailto:rohit@nodra.design">rohit@nodra.design</a><a href="https://wa.me/917011468325" target="_blank" rel="noopener noreferrer">WhatsApp +91 70114 68325</a><a href="#">Back to top</a></div>'
document.body.insertAdjacentHTML('beforeend','<dialog aria-label="Project viewer"><button class="close" aria-label="Close">×</button><div id="view"></div></dialog>')
const dlg=$('dialog'),view=$('#view')
function menu(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function show(content){menu(false);view.innerHTML=content;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('.close').focus({preventScroll:true})}
dlg.onclose=()=>view.replaceChildren()
const campaigns={
 ember:['Ember','Action camera concept','A drop of water catches the light on the orange casing. We move through the lens to the sensor, then pull back as the camera breaks the surface.','exploded','<button class="pill" data-play="ember">Play film · 15s</button>'],
 lapel:['Lapel','Studio venture','A small voice pin needs a sense of scale. A strip of light reveals the housing, then an exploded view shows the components inside.','inside','<button class="pill" data-play="reveal">Play reveal · 15s</button> <button class="pill" data-play="inside">Inside the pin · 10s</button>'],
}
function play(key,time){
 const titles={ember:'Ember · One Drop',inside:'Lapel · Inside the pin',reveal:'Lapel · Into the light'}
 show('<video controls playsinline preload="auto" aria-label="'+titles[key]+'" src="'+(key==='ember'?'one-drop':key)+'.mp4"></video><div class="meta">'+titles[key]+'</div>')
 const v=$('video');v.muted=key!=='ember';if(time)v.addEventListener('loadedmetadata',()=>{v.currentTime=time},{once:true});v.play().catch(()=>{})
}
if($('.stills')){
 $('.stills').innerHTML=['Metal finish','Lens','Exploded view','Splash','Ripple','Final reveal'].map((x,i)=>'<button data-play="ember" data-time="'+[0,2,4,8,11,13][i]+'" aria-label="Play from '+x+'"><img src="drop'+(i+1)+'.webp" alt=""></button>').join('')
 $('.chapters').innerHTML=['Detail','Inside','Water','Reveal'].map((x,i)=>'<button data-play="ember" data-time="'+[0,4,8,13][i]+'"><small>0'+(i+1)+'</small> '+x+'</button>').join('')
}else if(annual){
 const quarters=[['Launch','The first reveal','Introduce the camera range with a single hero product. Approve the lens details, orange finish and product claims before adapting the master artwork.','exploded'],['Launch + refresh','A second model','Launch a compact model and refresh the first model’s marketplace artwork for the summer sales window.','frame5'],['Launch','Inside the flagship','Bring the flagship sensor into focus with a technical film and matching feature visuals for product pages.','frame4'],['Launch + refresh','Ready for retail','Launch the final model. Reuse approved assets for festive retail displays and seasonal marketplace placements.','range']]
 $('.qs').innerHTML=quarters.map((x,i)=>'<button aria-pressed="false">Q'+(i+1)+'<small>'+x[0]+'</small></button>').join('')
 all('.qs button').forEach((b,i)=>b.onclick=()=>{all('.qs button').forEach(el=>el.setAttribute('aria-pressed',el===b));let [scope,h,p,img]=quarters[i];$('.quarter').innerHTML='<img src="'+img+'.webp" alt="Ember campaign study"><div><div class="label">Q'+(i+1)+' / '+scope+'</div><h3>'+h+'</h3><p>'+p+'</p><a class="line" href="#scope">Check deliverables</a></div>'})
 $('.qs button').click()
}
function workEmail(value){
 const [local,domain,extra]=value.trim().toLowerCase().split('@')
 if(!local||!domain||extra!==undefined||local.startsWith('.')||local.endsWith('.')||local.includes('..')||!/^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain))return false
 if(/(^|\.)(gmail|googlemail|hotmail|outlook|yahoo|ymail|rocketmail|live|msn|icloud|me|mac|aol|protonmail|proton|pm|gmx|yandex|mail|fastmail|tuta|tutanota|rediffmail|zoho|qq|163|126|naver|hey|yopmail|mailinator|guerrillamail|sharklasers|tempmail|temp-mail|10minutemail|throwawaymail|example|test|invalid|localhost)\.(com|co|net|org|in|de|us|uk|io|it|fr|me|ch|ru|es|ca|ai|xyz|cc|org\.uk|co\.[a-z]{2}|com\.[a-z]{2})$/.test(domain))return false
 return !/(^|\.)(privaterelay\.appleid\.com|duck\.com|simplelogin\.com|mozmail\.com|passinbox\.com|mail\.ru|t\.me|gmx\.at|proton\.me|outlook\.jp|hotmail\.nl|yahoo\.jp|maildrop\.cc|dispostable\.com|example|invalid|test|localhost)$/.test(domain)
}
function brief(mode){
 show(`<form id="contact" data-clarity-mask="true" action="https://formspree.io/f/meaoldbv" method="post"><h3>Start a project<span>.</span></h3><p>Only your name and work email are required. Please leave out confidential product details.</p>
 <fieldset><legend>Engagement</legend><label><input type="radio" name="service" value="Annual partnership" checked>Annual partnership</label><label><input type="radio" name="service" value="Single project">Single project</label></fieldset>
 <div class="pair"><label>Name <span>*</span><input name="name" autocomplete="name" required maxlength="70"></label><label>Company<input name="Company" autocomplete="organization" maxlength="90"></label></div>
 <label>Work email <span>*</span><input name="email" type="email" required autocomplete="email" placeholder="you@company.com" maxlength="100" aria-describedby="emailHint"></label>
 <p id="emailHint" aria-live="polite">Use your company email. Personal and temporary addresses aren’t accepted.</p>
 <div class="pair"><label id="volume">Planned launches<input name="Launches" type=number min=1 max=100 placeholder="e.g. 4"></label><label>First launch window<input name="Timing" placeholder="Month or quarter" maxlength="55"></label></div>
 <label>Project brief<textarea name="message" rows="3" maxlength="800" placeholder="Product category, deliverables and channels"></textarea></label>
 <button class="pill" type="submit">Review brief</button></form>`)
 const form=$('form'),fields=form.elements,name=fields.namedItem('name'),email=fields.email,hint=$('#emailHint'),help=hint.textContent
 const update=()=>{$('#volume').hidden=fields.service.value==='Single project';fields.Launches.disabled=$('#volume').hidden}
 if(mode==='single')fields.service.value='Single project'
 form.onchange=update;update()
 function validate(){
  name.setCustomValidity(name.value&&!name.value.trim()?'Enter your name.':'')
  const bad=email.value&&!workEmail(email.value)
  email.setCustomValidity(bad?'Enter your work email using your company domain.':'')
  hint.textContent=bad?'Please use a work address such as you@company.com.':help
  hint.classList.toggle('error',!!bad)
 }
 form.oninput=()=>{name.setCustomValidity('');email.setCustomValidity('');hint.textContent=help;hint.classList.remove('error')}
 email.onblur=validate
 form.onsubmit=e=>{
  e.preventDefault()
  name.value=name.value.trim();validate()
  if(!form.reportValidity())return
  const data=new FormData(form),labels={name:'Name',email:'Work email',service:'Engagement',message:'Project brief'}
  const body=[...data].filter(([,v])=>v.trim()).map(([k,v])=>(labels[k]||k)+': '+v).join('\n')
  form.hidden=true
  view.insertAdjacentHTML('beforeend','<article><h3>Review your brief<span>.</span></h3><pre data-clarity-mask="true"></pre><p>Send your enquiry to Nodra via Formspree.</p><button class="pill" id="send">Send enquiry</button> <button class="line" id="save">Save brief</button> <button class="line" id="edit">Edit</button><p role="status"></p></article>')
  $('pre').textContent=body
  const send=$('#send'),edit=$('#edit'),status=$('article [role=status]')
  send.onclick=async()=>{
   if(send.disabled)return
   send.disabled=edit.disabled=true;send.textContent='Sending…';status.textContent=''
   try{
    for(const [k,v] of Object.entries(window.nodraTrack?.attribution?.()||{}))data.set(k,v)
    const r=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}})
    if(!r.ok)throw Error()
    window.nodraTrack?.lead(annual?'partnerships':$('.eclipse')?'eclipse':'homepage')
    if(send.isConnected)show('<article><h3>Enquiry sent<span>.</span></h3><p>Thank you. We’ll reply to your work email.</p></article>')
   }catch{
    status.textContent='We couldn’t confirm delivery. Please retry or save the brief and email rohit@nodra.design.'
    send.disabled=edit.disabled=false;send.textContent='Retry'
   }
  }
  $('#save').onclick=()=>{let a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(body);a.download='Nodra-brief.txt';a.click()}
  edit.onclick=()=>{$('article').remove();form.hidden=false;name.focus()}
  dlg.scrollTop=0;send.focus()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(e.target===dlg||b?.matches('.close'))return dlg.close()
 if(!b)return
 if(b.closest('nav'))menu(false)
 const d=b.dataset
 if(d.play)play(d.play,+d.time||0)
 if(d.case==="forme")return formeGallery()
 if(d.case){let [name,type,copy,img,actions]=campaigns[d.case];show('<img class="case" src="'+img+'.webp" alt="'+name+'"><article><div class="label">'+type+'</div><h3>'+name+'</h3><p>'+copy+'</p>'+actions+' <button class="line" data-brief="single">Start a project</button></article>')}
 if(d.brief!==undefined)brief(d.brief||(annual?'annual':'single'))
})

function formeGallery(){
 const shots=[
 [2,'Glass','Forme serum viewed from below through lavender glass'],
 [4,'Droplet','A drop of serum suspended from the silver pump'],
 [5,'Texture','The bottle laid across a pearlescent stroke of cream'],
 [1,'Crescent','A translucent crescent of serum around the suspended bottle'],
 [3,'Reflection','The bottle standing in ripples of lavender water']]
 show(`<section class="forme" aria-label="Forme campaign gallery">
 <div class="fhead">Forme <output aria-live="polite"></output></div>
 <div class="fstage"><img alt=""></div>
 <div class="fnav"><button aria-label="Previous image">←</button>
 ${shots.map(([id,title])=>`<button class="fthumb" aria-label="Show ${title}"><img src="forme-${id}.webp" alt=""></button>`).join('')}
 <button aria-label="Next image">→</button></div></section>
 <article><div class="label">Skincare concept</div><h3>Forme Serum</h3><p>Five views of one bottle. A close-up catches a drop at the pump. In the wider shots, the same curve returns in a sweep of cream and a ripple of water.</p><button class="line" data-brief="single">Start a project</button></article>`)
 const stage=$('.fstage'),image=stage.querySelector('img'),buttons=all('.fnav button')
 let index=0,start
 function go(n){
  index=(n+shots.length)%shots.length
  const [id,title,alt]=shots[index]
  image.src='forme-'+id+'.webp';image.alt=alt
  $('.fhead output').textContent=title+'   /   0'+(index+1)+' of 05'
  all('.fthumb').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 }
 buttons.forEach((b,i)=>b.onclick=()=>go(i===0?index-1:i===buttons.length-1?index+1:i-1))
 const keys=e=>{if(!stage.isConnected)return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1))}}
 dlg.addEventListener('keydown',keys)
 dlg.addEventListener('close',()=>dlg.removeEventListener('keydown',keys),{once:true})
 stage.ontouchstart=e=>start=e.touches[0]
 stage.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-start.clientX
 if(Math.abs(dx)>Math.max(40,Math.abs(t.clientY-start.clientY)))go(index+(dx<0?1:-1))}
 go(0)
}


if($('.eclipse')){
 all('[data-enlarge]').forEach(button=>button.onclick=()=>{
  const image=button.querySelector('img').cloneNode()
  image.loading='eager'
  image.className='eclipse-large'
  show('')
  view.append(image)
 })
 document.addEventListener('click',event=>{
  if(event.target.closest('[data-brief],[data-enlarge]')) $('#film video').pause()
 })
}
