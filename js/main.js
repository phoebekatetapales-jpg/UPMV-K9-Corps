// ===== Event registration links =====
// Paste your Google Form link between the quotes. Use "default" for one form for every
// event, or give an event its own form. Until a link is added, Register shows "opens soon".
var REGISTER_LINKS = {
  'default': '',
  'demo-day': '',
  'drill': '',
  'orientation': ''
};

// ===== Contact details =====
// The email address that contact-form messages go to (also shown on the Contact page).
var CONTACT_EMAIL = '';
// Links to your social media pages. Leave empty to hide that button.
var SOCIAL_LINKS = {
  'Facebook': '',
  'Instagram': ''
};

// ===== Gallery photos =====
// Put photo files in the images/gallery folder, then list them here: file name, caption, topic.
// Topics: 'Training', 'Events', 'Our K9s', 'Community'. Add or remove lines as you like.
// A photo that hasn't been added yet shows a "Photo coming soon" tile.
var GALLERY_PHOTOS = [
  { file: 'photo-01.jpg', caption: '[Caption]', topic: 'Training' },
  { file: 'photo-02.jpg', caption: '[Caption]', topic: 'Our K9s' },
  { file: 'photo-03.jpg', caption: '[Caption]', topic: 'Events' },
  { file: 'photo-04.jpg', caption: '[Caption]', topic: 'Community' },
  { file: 'photo-05.jpg', caption: '[Caption]', topic: 'Training' },
  { file: 'photo-06.jpg', caption: '[Caption]', topic: 'Our K9s' },
  { file: 'photo-07.jpg', caption: '[Caption]', topic: 'Events' },
  { file: 'photo-08.jpg', caption: '[Caption]', topic: 'Training' },
  { file: 'photo-09.jpg', caption: '[Caption]', topic: 'Community' },
  { file: 'photo-10.jpg', caption: '[Caption]', topic: 'Our K9s' },
  { file: 'photo-11.jpg', caption: '[Caption]', topic: 'Events' },
  { file: 'photo-12.jpg', caption: '[Caption]', topic: 'Community' }
];

(function(){
  var titles={top:'Home',about:'About',join:'Volunteer',programs:'Programs',events:'Events',portals:'Portals',support:'Support us',donate:'Donate',contact:'Contact',faq:'FAQ',gallery:'Gallery'};
  var navFor={donate:'support'};
  var toastEl=document.querySelector('.toast'),toastTimer;
  function toast(msg){
    toastEl.textContent=msg;toastEl.classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastEl.classList.remove('show');},3200);
  }

  document.querySelectorAll('[data-register]').forEach(function(a){
    var url=REGISTER_LINKS[a.dataset.register]||REGISTER_LINKS['default'];
    if(url){a.href=url;a.target='_blank';a.rel='noopener';}
    else a.addEventListener('click',function(e){e.preventDefault();toast('Registration opens soon. Check back here for the link.');});
  });

  // Contact page: fill in email and social links from the settings above
  if(CONTACT_EMAIL) document.querySelectorAll('.contact-email').forEach(function(el){el.textContent=CONTACT_EMAIL;});
  var socials=document.querySelectorAll('[data-social]'), names=Object.keys(SOCIAL_LINKS).filter(function(k){return SOCIAL_LINKS[k];});
  if(names.length){
    var wrap=socials[0].parentNode;wrap.innerHTML='';
    names.forEach(function(k){var a=document.createElement('a');a.className='s social';a.href=SOCIAL_LINKS[k];a.target='_blank';a.rel='noopener';a.textContent=k+' ↗';wrap.appendChild(a);});
  } else socials.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();toast('Social links coming soon.');});});

  // Gallery: build tiles, topic filters and photo viewer
  var galGrid=document.getElementById('galGrid'), lb=document.getElementById('lightbox'), lbImg=lb.querySelector('img'), lbCap=lb.querySelector('figcaption'), lbIndex=0, lbReturn=null;
  var shapes=['tall','wide','','','','tall','wide','','tall','tall','wide','wide'], fills=['#f4ced3','#afd8fb','#fff500','#f0b5be','#2b6786','#e33529'];
  var pawSvg='<svg viewBox="0 0 100 100" width="44" height="44" aria-hidden="true"><g fill="currentColor"><ellipse cx="50" cy="66" rx="22" ry="18"/><ellipse cx="22" cy="40" rx="9" ry="12"/><ellipse cx="40" cy="24" rx="9" ry="12"/><ellipse cx="60" cy="24" rx="9" ry="12"/><ellipse cx="78" cy="40" rx="9" ry="12"/></g></svg>';
  GALLERY_PHOTOS.forEach(function(p,i){
    var fill=fills[i%fills.length], dark=fill==='#2b6786'||fill==='#e33529';
    var el=document.createElement('button');
    el.type='button';el.className='gal-item '+(shapes[i%shapes.length]||'');el.dataset.topic=p.topic;
    el.style.background=fill;el.style.color=dark?'#f6f6ed':'#e33529';
    el.setAttribute('aria-label',p.caption+' ('+p.topic+'), photo coming soon');el.tabIndex=-1;
    el.innerHTML='<span class="gal-empty">'+pawSvg+'<span class="s">Photo coming soon</span></span><span class="gal-cap"><span class="b"></span><span class="s"></span></span>';
    el.querySelector('.gal-cap .b').textContent=p.caption;el.querySelector('.gal-cap .s').textContent=p.topic;
    var img=new Image();img.alt=p.caption;img.loading='lazy';
    img.onload=function(){el.classList.add('has-photo');el.insertBefore(img,el.firstChild);el.querySelector('.gal-empty').remove();el.tabIndex=0;el.setAttribute('aria-label','Open photo: '+p.caption);};
    img.src='images/gallery/'+p.file;
    el.addEventListener('click',function(){if(el.classList.contains('has-photo')) openLb(el);});
    galGrid.appendChild(el);
  });
  function shownPhotos(){return [].filter.call(galGrid.querySelectorAll('.gal-item.has-photo'),function(x){return !x.hidden;});}
  function showLb(){var list=shownPhotos(),el=list[lbIndex],im=el.querySelector('img');lbImg.src=im.src;lbImg.alt=im.alt;lbCap.textContent=im.alt+' · '+el.dataset.topic+' · '+(lbIndex+1)+' of '+list.length;lb.querySelectorAll('.lb-nav').forEach(function(b){b.hidden=list.length<2;});}
  function openLb(el){lbReturn=el;lbIndex=shownPhotos().indexOf(el);lb.hidden=false;document.body.style.overflow='hidden';showLb();lb.querySelector('.lb-close').focus();}
  function closeLb(){lb.hidden=true;document.body.style.overflow='';if(lbReturn) lbReturn.focus();}
  function stepLb(d){var n=shownPhotos().length;lbIndex=(lbIndex+d+n)%n;showLb();}
  lb.querySelector('.lb-close').addEventListener('click',closeLb);
  lb.querySelector('.lb-prev').addEventListener('click',function(){stepLb(-1);});
  lb.querySelector('.lb-next').addEventListener('click',function(){stepLb(1);});
  lb.addEventListener('click',function(e){if(e.target===lb) closeLb();});
  document.addEventListener('keydown',function(e){
    if(lb.hidden) return;
    if(e.key==='Escape') closeLb(); else if(e.key==='ArrowLeft') stepLb(-1); else if(e.key==='ArrowRight') stepLb(1);
    else if(e.key==='Tab'){var f=[].filter.call(lb.querySelectorAll('button'),function(b){return !b.hidden;});var i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();}
  });
  document.querySelectorAll('.gal-chips button').forEach(function(b){
    b.addEventListener('click',function(){
      var cat=b.dataset.cat,n=0;
      document.querySelectorAll('.gal-chips button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});
      galGrid.querySelectorAll('.gal-item').forEach(function(x){x.hidden=cat!=='all'&&x.dataset.topic!==cat;if(!x.hidden)n++;});
      document.querySelector('.gal-none').hidden=n>0;
    });
  });

  // FAQ: search box and topic filters
  var faqSearch=document.getElementById('faqSearch'), faqCat='all';
  function filterFaq(){
    var term=faqSearch.value.trim().toLowerCase(), any=false;
    document.querySelectorAll('.faq-cat').forEach(function(cat){
      var inCat=faqCat==='all'||cat.dataset.cat===faqCat, shown=0;
      cat.querySelectorAll('.faq').forEach(function(q){
        var hit=inCat&&(!term||q.textContent.toLowerCase().indexOf(term)>-1);
        q.hidden=!hit; if(hit) shown++;
        if(term&&hit&&q.querySelector('.faq-a').textContent.toLowerCase().indexOf(term)>-1) q.open=true;
      });
      cat.hidden=!shown; if(shown) any=true;
    });
    document.querySelector('.faq-none').hidden=any;
  }
  faqSearch.addEventListener('input',filterFaq);
  document.querySelectorAll('.faq-chips button').forEach(function(b){
    b.addEventListener('click',function(){
      faqCat=b.dataset.cat;
      document.querySelectorAll('.faq-chips button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});
      filterFaq();
    });
  });

  var form=document.getElementById('contactForm');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var err=form.querySelector('.cform-err'), bad=[];
    ['name','email','message'].forEach(function(n){
      var f=form.elements[n], ok=f.value.trim()&&(n!=='email'||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.setAttribute('aria-invalid',ok?'false':'true'); if(!ok) bad.push(f);
    });
    if(bad.length){err.textContent=bad[0].name==='email'&&bad[0].value.trim()?'Please enter a valid email address.':'Please fill in your name, email and message.';bad[0].focus();return;}
    err.textContent='';
    if(!CONTACT_EMAIL){toast('Our contact email isn’t set up yet. Please call us instead.');return;}
    var v=function(n){return form.elements[n].value.trim();};
    var subject='['+v('topic')+'] Message from '+v('name');
    var body=v('message')+'\n\n'+v('name')+'\n'+v('email');
    location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    toast('Opening your email app…');
  });

  document.querySelectorAll('.copy').forEach(function(btn){
    btn.addEventListener('click',function(){
      var text=btn.closest('.pay-row').querySelector('.val').textContent.trim();
      var done=function(){toast('Copied: '+text);btn.textContent='Copied';setTimeout(function(){btn.textContent='Copy';},1800);};
      var fallback=function(){
        var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
        document.body.appendChild(t);t.select();
        var ok=false;try{ok=document.execCommand('copy');}catch(err){}
        t.remove();
        if(ok) done(); else toast('Couldn’t copy. Please copy it by hand.');
      };
      if(navigator.clipboard&&window.isSecureContext) navigator.clipboard.writeText(text).then(done,fallback);
      else fallback();
    });
  });

  function show(){
    var id=location.hash.slice(1);
    if(!titles[id]) id='top';
    document.querySelectorAll('.page').forEach(function(s){s.classList.toggle('active',s.dataset.page===id);});
    var navId=navFor[id]||id;
    document.querySelectorAll('nav a').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+navId);});
    document.title=(id==='top'?'':titles[id]+' · ')+'UPMV K9 Corps';
    window.scrollTo(0,0);
    var nav=document.querySelector(".site-nav"),on=nav.querySelector("a.active");
    nav.scrollLeft=on?(on.offsetLeft-nav.offsetLeft)-nav.clientWidth/2+on.offsetWidth/2:0;
  }
  var hdr=document.querySelector(".site-header");
  var toTop=document.getElementById("toTop"),toTopTimer;
  function onScroll(){
    hdr.classList.toggle("scrolled",window.scrollY>4);
    var show=window.scrollY>600;
    if(show&&toTop.hidden){toTop.hidden=false;clearTimeout(toTopTimer);requestAnimationFrame(function(){toTop.classList.add("show");});}
    else if(!show&&!toTop.hidden&&toTop.classList.contains("show")){toTop.classList.remove("show");toTopTimer=setTimeout(function(){toTop.hidden=true;},250);}
  }
  window.addEventListener("scroll",onScroll,{passive:true});
  toTop.addEventListener("click",function(){
    var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({top:0,behavior:reduce?"auto":"smooth"});
    document.querySelector(".site-header a").focus({preventScroll:true});
  });
  window.addEventListener("hashchange",show);
  show();
})();
