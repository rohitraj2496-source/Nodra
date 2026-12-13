const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=$('#menu'),nav=$('header')
function toggle(open){menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
function scrollState(){nav.classList.toggle('solid',scrollY>45)}
scrollState();addEventListener('scroll',scrollState,{passive:true})
const picks=all('.picker button'),shots=all('.scenes img')
picks.forEach((b,i)=>b.onclick=()=>{picks.forEach((item,j)=>{item.setAttribute('aria-pressed',i===j);shots[j].classList.toggle('active',j===i)});$('#sceneName').textContent=['Sound in colour','Nodra Beauty','Lapel'][i]})
const data=[
 ['Nodra Beauty','CGI product film','beauty.webp','beauty','A foundation bottle moves from a sunlit countertop to desert dunes. Close-ups of the pump and glass bring the focus back to the product.'],
 ['Lapel.pro','Product reveal','lapel.jpg','lapel','A narrow beam of light traces the edge of a wearable AI pin. The sequence moves from material details to a full product reveal.'],
 ['Four frequencies','Social campaign','fm-pink.jpg','fm-reel','Four colourways, four settings, one vertical edit. The earbuds and wardrobe share a colour in every frame so the idea reads even with the sound off.'],
 ['Colour therapy','Beauty campaign','colourblock.jpg','loop','A skincare duo in lime and magenta. The campaign pairs a bold launch visual with a texture study and a wide marketplace banner.',['macro.jpg','banner.jpg']],
 ['Sound in colour','Art direction','sound.webp',null,'A pair of orange headphones against a tonal backdrop. A close profile and a quiet expression put the feeling of listening at the centre of the campaign.'],
 ['Room for sound','Marketplace campaign','insp-gen.jpg',null,'We staged a pair of black earbuds against contrasting surfaces to separate the product from its shadow and leave space for a headline.',['insp-ref.jpg']]
]
const dialog=$('dialog'),screenEl=$('#screen'),form=$('form')
function closeFilm(){dialog.close()}
dialog.onclose=()=>{screenEl.querySelector('video')?.pause();screenEl.replaceChildren();document.body.classList.remove('locked')}
$('.close').onclick=closeFilm
dialog.onclick=e=>{let r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeFilm()}
const lapel={
 light:['Into the Light',...data[1].slice(1)],
 reveal:['Cinematic Reveal','Product film','pin.webp','reveal','A tangle of blue cables frames the pin as light travels across its surface.'],
 inside:['Inside the Pin','CGI film','inside.jpg','inside','An exploded view separates the layers of the wearable.'],
 board:['Film storyboard','Pre-production','board.webp',null,'Six frames map the camera moves from silhouette to final product shot.'],
 art:['Lapel pin','Campaign artwork','pin.webp',null,'Blue reflections outline the silver casing against a field of dark cables.']
}
all('[data-piece]').forEach(b=>b.onclick=()=>openFilm(b.dataset.piece))
function openFilm(index){
 let [name,type,poster,film,desc,others]=index<0?['Nodra showreel','Studio film','beauty.webp','reel','A 30-second selection of product animation, campaign imagery and social content.']:lapel[index]||data[index]
 $('#title').textContent=name;$('#meta').textContent=(index<0?'':index===1||lapel[index]?'Client · Lapel.pro · ':'Concept · ')+type;$('#desc').textContent=desc
 screenEl.innerHTML=film?'<video playsinline controls autoplay poster="media/'+poster+'" src="media/'+film+'.mp4"></video>':'<img src="media/'+poster+'" alt="'+name+'">'
 if(others)screenEl.insertAdjacentHTML('beforeend','<div class="extras">'+others.map(src=>'<img src="media/'+src+'" alt="Additional '+name+' visual">').join('')+'</div>')
 document.body.classList.add('locked');dialog.showModal();dialog.scrollTop=0
}
$('.watch').onclick=()=>openFilm(-1)
data.forEach(([title,category,src,film],i)=>{
 const b=document.createElement('button');b.className='project';b.dataset.group=i<2?'Films':'Campaigns'
 b.innerHTML='<div class="picture"><img loading="lazy" alt="" src="media/'+src+'"><span class="'+(film?'play':'view')+'">'+(film?'':'View')+'</span></div><div class="caption"><strong>'+title+'</strong><span>'+category+(i===1?' · Client':' · Concept')+'</span></div>'
 b.onclick=()=>openFilm(i);$('.projects').append(b)
})
all('.filters button').forEach(b=>b.onclick=()=>{all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('.project').forEach(p=>p.hidden=b.textContent!=='All'&&p.dataset.group!==b.textContent)})
const services=all('details')
services.forEach((row,i)=>{
 row.ontoggle=()=>{if(!row.open)return;services.forEach(s=>{if(s!==row)s.open=false});$('.art img').src='media/'+['macro.jpg','banner.jpg','insp-gen.jpg','fm-cobalt.jpg'][i];$('.art img').alt=['Skincare texture study','Three coordinated product variants','Earbuds campaign composition','Social campaign in cobalt blue'][i]}
 row.querySelector('a').onclick=()=>form.elements.service.selectedIndex=i+1
})
$('dialog a').onclick=()=>{closeFilm();form.elements.service.selectedIndex=1}
$('.compare input').oninput=e=>$('.compare').style.setProperty('--cut',e.target.value+'%')
const msg=$('#status'),submit=$('form button')
form.onsubmit=async e=>{
 e.preventDefault();if(submit.disabled)return
 const details=Object.fromEntries(new FormData(form))
 if(!form.reportValidity())return
 details.name=details.name.trim()
 details.email=details.email.trim()
 if(!details.message.trim()){msg.textContent='Please add a short project brief.';form.elements.message.focus();return}
 submit.disabled=true;msg.textContent='Sending…'
 try{
 let res=await fetch(form.action,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({...details,...window.nodraTrack?.attribution()}),signal:AbortSignal.timeout(15000)})
 if(!res.ok)throw Error()
 form.reset();msg.textContent='Thanks for your brief. We’ll reply within one working day.';window.nodraTrack?.lead('homepage',{category:details.service})
 }catch{msg.textContent='Delivery unconfirmed. Try again or email rohit@nodra.design.'}
 finally{submit.disabled=false}
}
