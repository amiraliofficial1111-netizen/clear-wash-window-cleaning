function initClearWashPage(){
const assetUrl=(name)=>'assets/'+name;
const services=[
 {slug:'residential',title:'Residential Window Cleaning',image:'hero-house.jpg',description:'Help your home look brighter and more inviting with professional window cleaning for residential properties.',details:'From living-room windows to large glass doors, thoughtfully maintained windows help bring natural light into your home. Tell us about your house, window access and the areas you would like cleaned.',benefits:['A brighter, more welcoming home','Clearer views through glass surfaces','Attention to the windows that make your home unique']},
 {slug:'commercial',title:'Commercial Window Cleaning',image:'commercial.jpg',description:'Maintain a clean and professional appearance for your business with window cleaning solutions for commercial properties.',details:'A building’s glass is part of its first impression. Clear Wash focuses on the window cleaning needs of commercial properties such as offices, retail spaces and storefronts.',benefits:['A more polished first impression','Clearer windows for visitors and employees','Service enquiries tailored to your property']},
 {slug:'interior',title:'Interior Window Cleaning',image:'interior.jpg',description:'Remove fingerprints, dust, smudges, and everyday buildup from interior glass surfaces.',details:'Interior glass can collect everyday smudges, fingerprints and dust. A careful approach to interior window cleaning helps refresh the look of your living or working spaces.',benefits:['Less visible smudging and buildup','Brighter-looking spaces','A detail-focused approach to interior glass']},
 {slug:'exterior',title:'Exterior Window Cleaning',image:'exterior.jpg',description:"Improve your property's exterior appearance by removing accumulated dirt and grime from exterior windows.",details:'Outdoor glass is exposed to changing weather, dust and everyday debris. Describe your property and accessible exterior windows to discuss suitable cleaning options.',benefits:['Cleaner-looking exterior glass','Improved property appearance','A clearer view from inside']},
 {slug:'screens',title:'Window Screen Cleaning',image:'screens.jpg',description:'Help maintain cleaner window screens by removing accumulated dust, dirt, and debris.',details:'Over time, window screens can collect dust, debris and outdoor residue. Ask about screen cleaning as part of your window care requirements.',benefits:['Less visible screen buildup','A more complete window care request','Screen cleaning tailored to accessible surfaces']},
 {slug:'tracks',title:'Window Tracks & Frame Cleaning',image:'tracks.jpg',description:'Give windows a more complete clean by addressing buildup around accessible tracks and frames.',details:'Frames and accessible tracks are easy to overlook. Ask about including these details in your window cleaning request.',benefits:['Attention to overlooked window details','Cleaner accessible tracks and frames','A more complete-looking window area']}
];
const icons={
 home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
 building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3"/>',
 window:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/>',
 sparkles:'<path d="m12 3 1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9L12 3ZM5 2v6M2 5h6m12 12v6m-3-3h6"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 sliders:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="10" cy="18" r="2" fill="white"/>',
 checkshield:'<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z"/><path d="m8 12 3 3 5-6"/>',
 chat:'<path d="M20 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3l5 4v-4h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM6 8h12M6 12h8"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2m-8 3h2"/>',
 clipboard:'<rect x="5" y="5" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1" fill="white"/><path d="M9 11h6m-6 4h6"/>',
 pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
};
const icon=(name)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[name]||icons.sparkles)+'</svg>';
function paintIcons(){document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
function linkQuote(){const path=location.pathname.replace(/\/index\.html$/,'/');return path==='/'?'#quote':'/contact#quote'}
const cardHTML=s=>'<article class="service-card"><a href="/'+s.slug+'" tabindex="-1" aria-hidden="true"><img src="'+assetUrl(s.image)+'" alt="Illustrative '+s.title.toLowerCase()+'" loading="lazy" decoding="async"></a><div class="service-card-content"><h3>'+s.title+'</h3><p>'+s.description+'</p><a class="card-link" href="/'+s.slug+'" aria-label="Learn more about '+s.title+'">Learn More</a></div></article>';
const serviceCards=document.getElementById('serviceCards'); if(serviceCards)serviceCards.innerHTML=services.map(cardHTML).join('');
const galleryItems=[['hero-house.jpg','Residential property'],['cleaner.jpg','Window glass cleaning'],['commercial.jpg','Commercial glass'],['interior.jpg','Clear interior windows'],['exterior.jpg','Exterior window care'],['tracks.jpg','Window frame detailing']];
const gallery=document.getElementById('gallery');if(gallery)gallery.innerHTML=galleryItems.map(([img,label])=>'<button type="button" class="gallery-item" data-image="'+img+'" data-caption="'+label+' — illustrative imagery"><img src="'+assetUrl(img)+'" alt="'+label+'" loading="lazy" decoding="async"><span class="gallery-caption">'+label+'</span></button>').join('');
const faqs=[
 ['How much does professional window cleaning cost?','Pricing depends on the property, window quantity, access and the service required. Request a quote for your specific needs; rates are not listed until confirmed.'],
 ['Do you clean both interior and exterior windows?','Interior and exterior options are shown in the proposed services. Please confirm which services are needed when you request your quote.'],
 ['How often should I have my windows cleaned?','The right frequency depends on your location, weather, property type and personal preferences. Discuss an appropriate schedule with the team.'],
 ['Do you provide commercial window cleaning?','Commercial window cleaning is included in the service design. Describe your property when requesting a quote so availability can be confirmed.'],
 ['Do I need to be home during the cleaning?','Access requirements depend on your property and the work being requested. Please confirm access and scheduling arrangements with the team.'],
 ['Do you clean window screens and tracks?','Screens and tracks are proposed additional window care options. Mention them in your enquiry so the scope can be confirmed.'],
 ['What happens if it rains on my scheduled cleaning day?','Weather arrangements will be confirmed directly with the team prior to scheduling.'],
 ['How can I request a free quote?','Complete the quote form with your contact information and property details. This design preview lets you download a request draft until the company’s lead system is connected.']
];const faqList=document.getElementById('faqList'); if(faqList)faqList.innerHTML=faqs.map(([q,a],i)=>'<details'+(i===0?' open':'')+'><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
const quote=document.getElementById('quoteFormContainer');if(quote)quote.innerHTML=`
<h3>Request Your Free Quote</h3>
<form id="quoteForm">
<div class="form-grid">
<div class="field"><label for="name">Full Name *</label><input name="Full name" id="name" placeholder="Your full name" autocomplete="name" required maxlength="100"></div>
<div class="field"><label for="email">Email Address *</label><input type="email" name="Email" id="email" placeholder="Your email" autocomplete="email" required maxlength="150"></div>
<div class="field"><label for="phone">Phone Number *</label><input type="tel" name="Phone" id="phone" placeholder="Your phone number" autocomplete="tel" required maxlength="40"></div>
<div class="field"><label for="property">Property Type *</label><select name="Property type" id="property" required><option value="">Select property type</option><option>Residential</option><option>Commercial</option></select></div>
<div class="field full"><label for="zip">Property Address or ZIP / Postal Code *</label><input name="Property address or postal code" id="zip" placeholder="Enter your property location" autocomplete="postal-code" required maxlength="200"></div>
<div class="field full"><label for="service">Required Window Cleaning Service *</label><select name="Service" id="service" required><option value="">Choose a service</option>${services.map(s=>'<option>'+s.title+'</option>').join('')}<option>Not sure — please advise</option></select></div>
<div class="field"><label for="windows">Number of Windows <span class="optional">(optional)</span></label><input type="number" min="1" max="10000" name="Approximate window count" id="windows" placeholder="e.g. 15"></div>
<div class="field"><label for="date">Preferred Date <span class="optional">(optional)</span></label><input type="date" name="Preferred date" id="date"></div>
<div class="field full"><label for="details">Additional Details</label><textarea name="Details" id="details" placeholder="Tell us more about your property and window cleaning needs..." maxlength="2000"></textarea></div>
<div class="field full"><label for="photos">Property Photos <span class="optional">(optional)</span></label><input type="file" id="photos" name="Photos" accept="image/*" multiple><span class="optional">Photo names are included in the draft; files are not uploaded.</span></div>
</div>
<p class="form-note">Design preview: submission downloads a quote-request draft to your device. No personal information is sent or stored by Clear Wash until its verified contact system is connected.</p>
<button class="btn btn-red" type="submit">Get My Free Quote</button>
<div id="formResult" class="form-result" role="status" hidden></div>
</form>`;
const form=document.getElementById('quoteForm');if(form){const date=document.getElementById('date');date.min=new Date().toISOString().slice(0,10);const params=new URLSearchParams(location.search);if(params.has('service'))document.getElementById('service').value=params.get('service');if(params.has('zip'))document.getElementById('zip').value=params.get('zip');form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const lines=['Clear Wash Window Cleaning — Quote Request Draft','Generated locally. This request has not been sent.',''];for(const [k,v] of new FormData(form)){if(k==='Photos')continue;if(v)lines.push(k+': '+v)}const files=[...document.getElementById('photos').files];if(files.length)lines.push('Photo filenames (attach separately): '+files.map(f=>f.name).join(', '));const blob=new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='clear-wash-quote-request.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);const result=document.getElementById('formResult');result.hidden=false;result.classList.remove('is-in');void result.offsetWidth;result.classList.add('is-in');result.textContent='Your quote-request draft has been downloaded. It has not been submitted to Clear Wash.';});}
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');if(menu&&nav){menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}))}
const slider=document.getElementById('compareSlider');if(slider)slider.addEventListener('input',()=>document.getElementById('comparison').style.setProperty('--position',slider.value+'%'));
const areaBtn=document.getElementById('areaCheck');if(areaBtn)areaBtn.addEventListener('click',()=>{const input=document.getElementById('areaZip');if(!input.value.trim()){input.focus();input.setCustomValidity('Enter your ZIP or postal code.');input.reportValidity();input.setCustomValidity('');return}if(document.getElementById('zip')){document.getElementById('zip').value=input.value;document.getElementById('quote').scrollIntoView({behavior:'smooth'});}else location.href='/contact?zip='+encodeURIComponent(input.value)+'#quote';});
const lightbox=document.getElementById('lightbox');if(lightbox){gallery?.addEventListener('click',e=>{const item=e.target.closest('[data-image]');if(!item)return;lightbox.querySelector('img').src=assetUrl(item.dataset.image);lightbox.querySelector('img').alt=item.dataset.caption;lightbox.querySelector('p').textContent=item.dataset.caption;lightbox.showModal()});lightbox.querySelector('.dialog-close').onclick=()=>lightbox.close();lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});}
const legal=document.getElementById('legalDialog');if(legal){document.querySelectorAll('[data-legal]').forEach(b=>b.onclick=()=>{const privacy=b.dataset.legal==='privacy';legal.querySelector('h2').textContent=privacy?'Privacy Policy — Design Preview':'Terms & Conditions — Design Preview';legal.querySelector('p').textContent=privacy?'This design preview does not transmit or store quote form submissions. Quote drafts are downloaded to your device. The business’s approved privacy policy and contact details must be provided before public launch.':'This website is a design preview with illustrative imagery and proposed service categories. Actual service availability, pricing, and terms must be confirmed with the business before public launch.';legal.showModal()});legal.querySelector('.dialog-close').onclick=()=>legal.close();legal.addEventListener('click',e=>{if(e.target===legal)legal.close()})}
paintIcons();
setupMotion();
setupMousePhotos();
setupBubbles();

}
function setupMousePhotos(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 document.querySelectorAll('[data-mouse]').forEach(img=>{
  const frame=img.closest('.mouse-frame');
  if(!frame)return;
  frame.addEventListener('mousemove',e=>{
   const r=frame.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width-.5;
   const y=(e.clientY-r.top)/r.height-.5;
   img.style.transform=`scale(1.12) translate(${(-x*18).toFixed(1)}px, ${(-y*14).toFixed(1)}px)`;
  });
  frame.addEventListener('mouseleave',()=>{img.style.transform='';});
 });
}
function setupBubbles(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layer=document.createElement('div');
 layer.className='bubbles';
 layer.setAttribute('aria-hidden','true');
 document.body.append(layer);
 const bubbles=[];
 let lastX=0,lastY=0,px=-9999,py=-9999,running=false,raf=0;
 const blast=b=>{
  if(b.popping)return;
  b.popping=true;
  b.el.remove();
  const node=document.createElement('span');
  node.className='bubble-blast';
  node.style.transform=`translate(${(b.x+b.size/2).toFixed(1)}px,${(b.y+b.size/2).toFixed(1)}px)`;
  node.innerHTML='<i class="flash"></i><i class="ring"></i>'+[0,45,90,135,180,225,270,315].map(deg=>{
   const rad=deg*Math.PI/180,dist=22+Math.random()*18;
   return `<i class="spark" style="--dx:${Math.cos(rad)*dist}px;--dy:${Math.sin(rad)*dist}px"></i>`;
  }).join('');
  layer.append(node);
  setTimeout(()=>node.remove(),640);
 };
 const spawn=(x,y)=>{
  const el=document.createElement('span');
  el.className='bubble';
  const size=16+Math.random()*28;
  el.style.width=el.style.height=size+'px';
  layer.append(el);
  bubbles.push({el,x:x-size/2,y:y-size/2,size,vx:(Math.random()-.5)*0.55,vy:-0.28-Math.random()*0.7,phase:Math.random()*6,born:performance.now(),life:2400+Math.random()*1400,popping:false});
  if(!running){running=true;raf=requestAnimationFrame(frame);}
 };
 const frame=now=>{
  for(let i=bubbles.length-1;i>=0;i--){
   const b=bubbles[i];
   if(b.popping){bubbles.splice(i,1);continue;}
   const age=now-b.born;
   if(age>b.life){b.el.remove();bubbles.splice(i,1);continue;}
   b.x+=b.vx+Math.sin(now/700+b.phase)*0.3;
   b.y+=b.vy;
   const cx=b.x+b.size/2,cy=b.y+b.size/2;
   if(age>900&&Math.hypot(cx-px,cy-py)<=b.size/2+6){blast(b);bubbles.splice(i,1);continue;}
   b.el.style.opacity=String(age>b.life-450?Math.max(0,(b.life-age)/450):1);
   b.el.style.transform=`translate(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px)`;
  }
  if(bubbles.length)raf=requestAnimationFrame(frame);
  else running=false;
 };
 addEventListener('pointermove',e=>{
  px=e.clientX;py=e.clientY;
  const dx=e.clientX-lastX,dy=e.clientY-lastY;
  if(dx*dx+dy*dy<72*72)return;
  lastX=e.clientX;lastY=e.clientY;
  spawn(e.clientX,e.clientY);
 },{passive:true});
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){running=false;cancelAnimationFrame(raf);}
  else if(bubbles.length){running=true;raf=requestAnimationFrame(frame);}
 });
}
function setupMotion(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduce) document.documentElement.classList.add('motion');
 const groups=[
  ['.about-grid','.about-visual, .section-copy'],
  ['#serviceCards','.service-card'],
  ['.benefits-grid','div'],
  ['.process-grid','article'],
  ['.property-grid','article'],
  ['#gallery','.gallery-item'],
  ['.faq-grid','.section-copy, .faq-list details'],
  ['.quote-grid','.quote-intro, .quote-card'],
  ['.closing-inner','div, .btn'],
  ['.inner-hero .wrap','div, img'],
  ['.story-block','.story-copy, .story-photo'],
  ['.story-photos','figure'],
  ['.story-close','p, .story-cities, h2']
 ];
 const items=[];
 groups.forEach(([root,kids])=>{
  document.querySelectorAll(root).forEach(parent=>{
   parent.querySelectorAll(':scope > '+kids.split(',').map(s=>s.trim()).join(', :scope > ')).forEach((el,i)=>{
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay',Math.min(i,6)*75+'ms');
    items.push(el);
   });
  });
 });
 const lines=[...document.querySelectorAll('.process-grid')];
 const mark=el=>el.classList.add('in-view');
 if(reduce||!('IntersectionObserver' in window)){items.forEach(mark);lines.forEach(mark);return}
 const io=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   mark(entry.target);
   io.unobserve(entry.target);
  });
 },{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
 items.forEach(el=>io.observe(el));
 lines.forEach(el=>io.observe(el));
 document.querySelectorAll('.faq-list details').forEach(d=>{
  d.addEventListener('toggle',()=>{
   if(!d.open)return;
   const p=d.querySelector('p');
   if(!p)return;
   p.classList.remove('faq-in');
   void p.offsetWidth;
   p.classList.add('faq-in');
  });
 });
}

initClearWashPage();
