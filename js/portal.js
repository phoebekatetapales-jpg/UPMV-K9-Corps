(function(){
var DAY=86400000, today=new Date(); today.setHours(0,0,0,0);
function d(offset){return new Date(today.getTime()+offset*DAY);}
function fmt(dt){return dt.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});}
function days(dt){return Math.round((dt-today)/DAY);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var ICON={
  user:'<svg class="ico" viewBox="0 0 48 48"><circle cx="24" cy="14" r="8"/><path d="M8 44c0-10 7-16 16-16s16 6 16 16"/></svg>',
  paw:'<svg viewBox="0 0 100 100" width="26" height="26" aria-hidden="true"><g fill="currentColor"><ellipse cx="50" cy="66" rx="22" ry="18"/><ellipse cx="22" cy="40" rx="9" ry="12"/><ellipse cx="40" cy="24" rx="9" ry="12"/><ellipse cx="60" cy="24" rx="9" ry="12"/><ellipse cx="78" cy="40" rx="9" ry="12"/></g></svg>',
  clip:'<svg class="ico" viewBox="0 0 48 48"><rect x="10" y="7" width="28" height="36" rx="3"/><path d="M18 4h12v6H18zM16 21h16M16 29h16M16 37h9"/></svg>',
  home:'<svg class="ico" viewBox="0 0 48 48"><path d="M6 22 24 7l18 15M11 18v24h26V18"/></svg>',
  target:'<svg class="ico" viewBox="0 0 48 48"><circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="3" fill="currentColor"/></svg>',
  cal:'<svg class="ico" viewBox="0 0 48 48"><rect x="6" y="9" width="36" height="33" rx="3"/><path d="M6 19h36M16 5v8M32 5v8"/></svg>',
  shield:'<svg class="ico" viewBox="0 0 48 48"><path d="M24 4 7 10v12c0 11 7 19 17 22 10-3 17-11 17-22V10Z"/><path d="m16 24 6 6 10-12"/></svg>',
  heart:'<svg class="ico" viewBox="0 0 48 48"><path d="M24 41S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24Z"/></svg>',
  medal:'<svg class="ico" viewBox="0 0 48 48"><circle cx="24" cy="18" r="12"/><path d="m17 28-4 16 11-6 11 6-4-16"/></svg>',
  search:'<svg class="ico" viewBox="0 0 48 48"><circle cx="21" cy="21" r="13"/><path d="m31 31 11 11"/></svg>',
  folder:'<svg class="ico" viewBox="0 0 48 48"><path d="M5 12a3 3 0 0 1 3-3h10l4 5h18a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z"/></svg>',
  link:'<svg class="ico" viewBox="0 0 48 48"><circle cx="17" cy="24" r="11"/><circle cx="31" cy="24" r="11"/></svg>',
  chart:'<svg class="ico" viewBox="0 0 48 48"><path d="M6 42h36M12 36V22M22 36V12M32 36V26M40 36V16"/></svg>'
};

/* ---------- sample data (dates are relative to today so the demo stays current) ---------- */
function seed(){return{
  vol:{
    sessions:[
      {id:'s1',title:'Basic obedience refresher',day:-30,hours:2,done:true},
      {id:'s2',title:'Area search fundamentals',day:-16,hours:3,done:true},
      {id:'s3',title:'First aid for K9s',day:-6,hours:2,done:true},
      {id:'s4',title:'Rubble pile familiarisation',day:4,hours:3,signed:true},
      {id:'s5',title:'Night search exercise',day:11,hours:3,signed:false},
      {id:'s6',title:'Radio and comms drill',day:18,hours:2,signed:false}
    ],
    events:[
      {id:'e1',title:'New volunteer orientation',day:5,place:'[Venue]',reg:false},
      {id:'e2',title:'Community K9 demo day',day:12,place:'[Venue]',reg:true},
      {id:'e3',title:'Disaster preparedness drill',day:26,place:'[Venue]',reg:false}
    ],
    available:true,
    checks:[['Certification current',true],['Gear issued',true],['Orientation completed',true],['Medical clearance',false]]
  },
  k9:{
    dogs:[
      {id:'max',name:'Max',breed:'Belgian Malinois',age:4,role:'Search and rescue',status:'Ready',color:'#afd8fb'},
      {id:'kira',name:'Kira',breed:'Labrador Retriever',age:6,role:'Detection',status:'In training',color:'#fff500'}
    ],
    health:[
      {dog:'max',day:-40,type:'Vaccination',note:'Rabies booster',due:325},
      {dog:'max',day:-12,type:'Vet check',note:'Annual check-up',due:353},
      {dog:'kira',day:-370,type:'Vaccination',note:'5-in-1',due:-5},
      {dog:'kira',day:-60,type:'Vet check',note:'Joint assessment',due:120},
      {dog:'kira',day:-20,type:'Deworming',note:'Routine',due:70}
    ],
    certs:[
      {dog:'max',name:'Area search',day:210},
      {dog:'max',name:'Obedience',day:95},
      {dog:'kira',name:'Obedience',day:20},
      {dog:'kira',name:'Detection (basic)',day:-15}
    ]
  },
  adm:{
    apps:[
      {id:'a1',name:'Jamie Santos',dog:'Yes (Border Collie)',day:-2,status:'Pending'},
      {id:'a2',name:'Riley Mendoza',dog:'No',day:-3,status:'Pending'},
      {id:'a3',name:'Pat Villanueva',dog:'Yes (German Shepherd)',day:-5,status:'Pending'},
      {id:'a4',name:'Morgan Lim',dog:'Yes (Labrador)',day:-9,status:'Approved'},
      {id:'a5',name:'Casey Bautista',dog:'No',day:-12,status:'Declined'},
      {id:'a6',name:'Drew Navarro',dog:'Yes (Aspin)',day:-14,status:'Approved'}
    ],
    teams:[
      {team:'Team 1',handler:'Sam Cruz',dog:'Max',ready:true},
      {team:'Team 2',handler:'Sam Cruz',dog:'Kira',ready:false,why:'Detection certificate expired'},
      {team:'Team 3',handler:'Alex Reyes',dog:'Bantay',ready:true},
      {team:'Team 4',handler:'Morgan Lim',dog:'Luna',ready:false,why:'Medical clearance pending'}
    ],
    resources:['Volunteer handbook','Deployment procedures','Training schedule','K9 health guidelines','Equipment checklist'],
    partners:[['[Partner name]','Partner'],['[Sponsor name]','Sponsor'],['[Partner name]','Partner']],
    months:[['Jul',38,6],['Aug',42,7],['Sep',35,6],['Oct',51,8],['Nov',47,8],['Dec',18,3]]
  }
};}

var KEY='upmvK9DemoPortal.v1', S;
try{S=JSON.parse(localStorage.getItem(KEY))||seed();}catch(e){S=seed();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}

var toastEl=document.querySelector('.toast'),tt;
function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove('show');},2600);}

function certStatus(c){var n=c.day;return n<0?['Expired','t-bad']:n<=30?['Due in '+n+' days','t-warn']:['Current','t-ok'];}
function dueStatus(n){return n<0?['Overdue','t-bad']:n<=30?['Due soon','t-warn']:['Up to date','t-ok'];}
function dogName(id){var x=S.k9.dogs.filter(function(g){return g.id===id;})[0];return x?x.name:id;}

/* ---------- role definitions ---------- */
var ROLES={
  volunteer:{label:'Volunteer',who:'Alex Reyes',sub:'Volunteer · Team 3',color:'#f4ced3',sections:[
    ['overview','Overview','home'],['training','Training','target'],['events','Events','cal'],['deployment','Deployment','shield']]},
  handler:{label:'K9 handler',who:'Sam Cruz',sub:'K9 handler · Teams 1 and 2',color:'#afd8fb',sections:[
    ['dogs','My K9s','paw'],['health','Health records','heart'],['certs','Certifications','medal']]},
  admin:{label:'Administrator',who:'Admin',sub:'Administrator',color:'#fff3a6',sections:[
    ['overview','Overview','home'],['screening','Screening','search'],['readiness','Readiness','shield'],['resources','Resources','folder'],['partners','Partners','link'],['reports','Reports','chart']]}
};

/* ---------- views ---------- */
function stat(n,l,bg,fg){return '<div class="card stat" style="background:'+bg+';color:'+(fg||'inherit')+'"><div class="b n">'+n+'</div><div class="s l">'+l+'</div></div>';}

var V={
volunteer:{
  overview:function(){
    var v=S.vol, done=v.sessions.filter(function(s){return s.done;}), hrs=done.reduce(function(a,s){return a+s.hours;},0);
    var next=v.events.filter(function(e){return e.reg;}).sort(function(a,b){return a.day-b.day;})[0];
    var nextS=v.sessions.filter(function(s){return !s.done&&s.signed;}).sort(function(a,b){return a.day-b.day;})[0];
    var goal=24, pct=Math.min(100,Math.round(hrs/goal*100));
    return '<h1 class="b">Hi, Alex</h1><p class="lead s">Here is your training, events and deployment status.</p>'+
    '<div class="grid g4">'+stat(hrs,'Training hours','#e33529','#f6f6ed')+stat(done.length,'Sessions completed','#afd8fb','#2b6786')+
    stat(next?fmt(d(next.day)).replace(/, \d{4}/,''):'None','Next event','#fff500')+
    stat(v.available?'Available':'Away','Deployment status',v.available?'#2b6786':'#e8e6de',v.available?'#f6f6ed':'#555')+'</div>'+
    '<div class="grid g2" style="margin-top:16px">'+
    '<div class="card"><h2 class="b">Certification progress</h2><div class="prog" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><span style="width:'+pct+'%"></span></div><p class="s" style="font-size:12px;margin:12px 0 0">'+hrs+' of '+goal+' training hours toward your next certification</p></div>'+
    '<div class="card"><h2 class="b">Coming up</h2><div class="list">'+
    (nextS?'<div class="row"><span class="s date">'+fmt(d(nextS.day))+'</span><span class="b t">'+esc(nextS.title)+'<span class="sub">Training · '+nextS.hours+' hrs</span></span></div>':'')+
    (next?'<div class="row"><span class="s date">'+fmt(d(next.day))+'</span><span class="b t">'+esc(next.title)+'<span class="sub">Event · '+esc(next.place)+'</span></span></div>':'')+
    (!nextS&&!next?'<p class="empty s">Nothing scheduled. Sign up for training or an event.</p>':'')+
    '</div></div></div>';
  },
  training:function(){
    var v=S.vol, up=v.sessions.filter(function(s){return !s.done;}), past=v.sessions.filter(function(s){return s.done;});
    return '<h1 class="b">Training</h1><p class="lead s">Sign up for upcoming sessions. Completed sessions count toward certification.</p>'+
    '<div class="card"><h2 class="b">Upcoming sessions</h2><div class="list">'+up.map(function(s){
      return '<div class="row"><span class="s date">'+fmt(d(s.day))+'</span><span class="b t">'+esc(s.title)+'<span class="sub">'+s.hours+' hrs</span></span>'+
      (s.signed?'<span class="s tag t-ok">Signed up</span><button class="btn ghost small s" data-act="unsign" data-id="'+s.id+'">Cancel</button>':'<button class="btn small s" data-act="sign" data-id="'+s.id+'">Sign up</button>')+'</div>';
    }).join('')+'</div></div>'+
    '<div class="card" style="margin-top:16px"><h2 class="b">Completed</h2><div class="list">'+past.map(function(s){
      return '<div class="row"><span class="s date">'+fmt(d(s.day))+'</span><span class="b t">'+esc(s.title)+'<span class="sub">'+s.hours+' hrs</span></span><span class="s tag t-mute">Completed</span></div>';
    }).join('')+'</div></div>';
  },
  events:function(){
    return '<h1 class="b">Events</h1><p class="lead s">Register for community events, demos and drills.</p><div class="grid g3">'+S.vol.events.map(function(e,i){
      var bg=['#f4ced3','#afd8fb','#fff500'][i%3];
      return '<div class="card" style="background:'+bg+'"><span class="s tag t-mute" style="background:rgba(255,255,255,0.6)">'+fmt(d(e.day))+'</span><h2 class="b" style="margin:16px 0 8px;font-size:38px">'+esc(e.title)+'</h2><p class="s" style="font-size:11px;margin:0 0 20px">'+esc(e.place)+' · in '+e.day+' days</p>'+
      (e.reg?'<span class="s tag t-ok" style="margin-right:8px">Registered</span><button class="btn ghost small s" data-act="unreg" data-id="'+e.id+'">Cancel</button>':'<button class="btn s" data-act="reg" data-id="'+e.id+'">Register</button>')+'</div>';
    }).join('')+'</div>';
  },
  deployment:function(){
    var v=S.vol, ok=v.checks.filter(function(c){return c[1];}).length;
    return '<h1 class="b">Deployment</h1><p class="lead s">Let coordinators know if you can be called out.</p><div class="grid g2">'+
    '<div class="card" style="background:'+(v.available?'#2b6786':'#f6f6ed')+';color:'+(v.available?'#f6f6ed':'inherit')+'"><h2 class="b">Availability</h2>'+
    '<button class="switch s" role="switch" aria-checked="'+v.available+'" data-act="avail"><span class="tr"></span><span>'+(v.available?'Available for deployment':'Not available')+'</span></button>'+
    '<p class="s" style="font-size:11px;margin:18px 0 0;opacity:0.85">'+(v.available?'Coordinators can include you in call-outs.':'You will not be included in call-outs until you switch this back on.')+'</p></div>'+
    '<div class="card"><h2 class="b">Readiness checklist</h2><p class="s" style="font-size:11px;margin:-6px 0 10px;color:#555">'+ok+' of '+v.checks.length+' complete</p>'+v.checks.map(function(c){
      return '<div class="check s"><i style="background:'+(c[1]?'#d6efd8;color:#1e6b2a':'#ffd6d2;color:#b0241b')+'">'+(c[1]?'✓':'!')+'</i>'+esc(c[0])+(c[1]?'':' <span class="tag t-bad">Pending</span>')+'</div>';
    }).join('')+'</div></div>';
  }
},
handler:{
  dogs:function(){
    return '<h1 class="b">My K9s</h1><p class="lead s">Profiles for the dogs you handle.</p><div class="grid g2">'+S.k9.dogs.map(function(g){
      var recs=S.k9.health.filter(function(h){return h.dog===g.id;}), over=recs.filter(function(h){return h.due<0;}).length;
      var certs=S.k9.certs.filter(function(c){return c.dog===g.id;}), exp=certs.filter(function(c){return c.day<0;}).length;
      return '<div class="card"><div class="dog"><div class="pic" style="background:'+g.color+';color:#e33529">'+ICON.paw.replace('width="26" height="26"','width="46" height="46"')+'</div><div><div class="b">'+esc(g.name)+'</div>'+
      '<span class="s tag '+(g.status==='Ready'?'t-ok':'t-info')+'">'+esc(g.status)+'</span></div></div>'+
      '<dl class="kv"><dt>Breed</dt><dd>'+esc(g.breed)+'</dd><dt>Age</dt><dd>'+g.age+' years</dd><dt>Role</dt><dd>'+esc(g.role)+'</dd><dt>Health</dt><dd>'+(over?'<span class="tag t-bad s">'+over+' overdue</span>':'<span class="tag t-ok s">Up to date</span>')+'</dd><dt>Certificates</dt><dd>'+certs.length+' on file'+(exp?' · <span class="tag t-bad s">'+exp+' expired</span>':'')+'</dd></dl></div>';
    }).join('')+'</div>';
  },
  health:function(){
    var rows=S.k9.health.slice().sort(function(a,b){return b.day-a.day;});
    return '<h1 class="b">Health records</h1><p class="lead s">Vet visits, vaccinations and when the next one is due.</p>'+
    '<div class="card"><h2 class="b">Add a record</h2><form class="add" id="addHealth">'+
    '<label class="f">K9<select name="dog">'+S.k9.dogs.map(function(g){return '<option value="'+g.id+'">'+esc(g.name)+'</option>';}).join('')+'</select></label>'+
    '<label class="f">Type<select name="type"><option>Vet check</option><option>Vaccination</option><option>Deworming</option><option>Injury</option></select></label>'+
    '<label class="f">Notes<input name="note" required maxlength="60" placeholder="e.g. Annual check-up"></label>'+
    '<label class="f">Next due in (days)<input name="due" type="number" min="0" max="999" value="365"></label>'+
    '<button class="btn s" type="submit">Add</button></form></div>'+
    '<div class="card" style="margin-top:16px"><div class="tablewrap"><table><thead><tr><th>Date</th><th>K9</th><th>Type</th><th>Notes</th><th>Next due</th><th>Status</th></tr></thead><tbody>'+rows.map(function(h){
      var st=dueStatus(h.due);
      return '<tr><td>'+fmt(d(h.day))+'</td><td><strong>'+esc(dogName(h.dog))+'</strong></td><td>'+esc(h.type)+'</td><td>'+esc(h.note)+'</td><td>'+fmt(d(h.due))+'</td><td><span class="tag s '+st[1]+'">'+st[0]+'</span></td></tr>';
    }).join('')+'</tbody></table></div></div>';
  },
  certs:function(){
    var rows=S.k9.certs.slice().sort(function(a,b){return a.day-b.day;});
    var exp=rows.filter(function(c){return c.day<0;}).length, soon=rows.filter(function(c){return c.day>=0&&c.day<=30;}).length;
    return '<h1 class="b">Certifications</h1><p class="lead s">See what is current and what is due to renew.</p>'+
    '<div class="grid g3">'+stat(rows.length-exp-soon,'Current','#d6efd8','#1e6b2a')+stat(soon,'Due within 30 days','#fff3a6','#6b5600')+stat(exp,'Expired','#ffd6d2','#b0241b')+'</div>'+
    '<div class="card" style="margin-top:16px"><div class="list">'+rows.map(function(c){
      var st=certStatus(c);
      return '<div class="row"><span class="s date">'+(c.day<0?'Expired':'Expires')+'<br>'+fmt(d(c.day))+'</span><span class="b t">'+esc(c.name)+'<span class="sub">'+esc(dogName(c.dog))+'</span></span><span class="tag s '+st[1]+'">'+st[0]+'</span>'+
      (c.day<=30?'<button class="btn small s" data-act="renew" data-dog="'+c.dog+'" data-name="'+esc(c.name)+'">Book renewal</button>':'')+'</div>';
    }).join('')+'</div></div>';
  }
},
admin:{
  overview:function(){
    var a=S.adm, pend=a.apps.filter(function(x){return x.status==='Pending';}).length, ready=a.teams.filter(function(t){return t.ready;}).length;
    var due=S.k9.certs.filter(function(c){return c.day<=30;}).length;
    return '<h1 class="b">Overview</h1><p class="lead s">The Corps at a glance.</p><div class="grid g4">'+
    stat(pend,'Applications to review','#e33529','#f6f6ed')+stat(ready+' / '+a.teams.length,'K9 teams ready','#2b6786','#f6f6ed')+stat(due,'Certificates expired or due','#fff500')+stat(S.vol.events.length,'Upcoming events','#f4ced3','#e33529')+'</div>'+
    '<div class="grid g2" style="margin-top:16px"><div class="card"><h2 class="b">Needs attention</h2><div class="list">'+
    a.teams.filter(function(t){return !t.ready;}).map(function(t){return '<div class="row"><span class="b t">'+esc(t.team)+' · '+esc(t.dog)+'<span class="sub">'+esc(t.why)+'</span></span><span class="tag s t-bad">Not ready</span></div>';}).join('')+
    (pend?'<div class="row"><span class="b t">'+pend+' application'+(pend>1?'s':'')+' waiting<span class="sub">Screening</span></span><a class="btn small s" href="#admin/screening">Review</a></div>':'')+
    '</div></div><div class="card"><h2 class="b">Recent applications</h2><div class="list">'+a.apps.slice(0,4).map(function(x){
      return '<div class="row"><span class="s date">'+fmt(d(x.day))+'</span><span class="b t">'+esc(x.name)+'</span>'+appTag(x.status)+'</div>';}).join('')+'</div></div></div>';
  },
  screening:function(){
    var f=S.filter||'All', rows=S.adm.apps.filter(function(x){return f==='All'||x.status===f;});
    return '<h1 class="b">Screening</h1><p class="lead s">Review membership applications.</p><div class="filters">'+['All','Pending','Approved','Declined'].map(function(s){
      var n=s==='All'?S.adm.apps.length:S.adm.apps.filter(function(x){return x.status===s;}).length;
      return '<button class="s'+(s===f?' on':'')+'" data-act="filter" data-f="'+s+'">'+s+' ('+n+')</button>';}).join('')+'</div>'+
    '<div class="card"><div class="tablewrap"><table><thead><tr><th>Applied</th><th>Name</th><th>Has a dog</th><th>Status</th><th></th></tr></thead><tbody>'+
    (rows.length?rows.map(function(x){
      return '<tr><td>'+fmt(d(x.day))+'</td><td><strong>'+esc(x.name)+'</strong></td><td>'+esc(x.dog)+'</td><td>'+appTag(x.status)+'</td><td style="white-space:nowrap;text-align:right">'+
      (x.status==='Pending'?'<button class="btn small s" data-act="approve" data-id="'+x.id+'">Approve</button> <button class="btn ghost small s" data-act="decline" data-id="'+x.id+'">Decline</button>':'<button class="btn ghost small s" data-act="undo" data-id="'+x.id+'">Move to pending</button>')+'</td></tr>';
    }).join(''):'<tr><td colspan="5" class="empty s">No applications here.</td></tr>')+'</tbody></table></div></div>';
  },
  readiness:function(){
    return '<h1 class="b">Readiness</h1><p class="lead s">Know which teams are ready to deploy.</p><div class="grid g2">'+S.adm.teams.map(function(t){
      return '<div class="card" style="background:'+(t.ready?'#2b6786':'#f6f6ed')+';color:'+(t.ready?'#f6f6ed':'inherit')+'"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><h2 class="b" style="margin:0">'+esc(t.team)+'</h2><span class="tag s '+(t.ready?'t-ok':'t-bad')+'">'+(t.ready?'Ready':'Not ready')+'</span></div>'+
      '<p class="s" style="font-size:12px;margin:14px 0 0">Handler: '+esc(t.handler)+' · K9: '+esc(t.dog)+'</p>'+(t.why?'<p class="s" style="font-size:11px;margin:8px 0 0;color:#b0241b">'+esc(t.why)+'</p>':'')+'</div>';
    }).join('')+'</div>';
  },
  resources:function(){
    return '<h1 class="b">Resources</h1><p class="lead s">Documents for members. These are demo placeholders.</p><div class="card"><div class="list">'+S.adm.resources.map(function(r){
      return '<div class="row"><span style="color:#e33529">'+ICON.folder+'</span><span class="b t">'+esc(r)+'<span class="sub">Demo file</span></span><button class="btn ghost small s" data-act="demo">Open</button></div>';
    }).join('')+'</div></div>';
  },
  partners:function(){
    return '<h1 class="b">Partners</h1><p class="lead s">Organisations that support the Corps. Placeholder names.</p><div class="grid g3">'+S.adm.partners.map(function(p,i){
      return '<div class="card" style="background:'+['#f4ced3','#fff500','#afd8fb'][i%3]+'"><span class="tag s t-mute" style="background:rgba(255,255,255,0.6)">'+esc(p[1])+'</span><h2 class="b" style="margin:16px 0 0;font-size:38px">'+esc(p[0])+'</h2></div>';
    }).join('')+'</div>';
  },
  reports:function(){
    var m=S.adm.months, hrs=m.reduce(function(a,x){return a+x[1];},0), ses=m.reduce(function(a,x){return a+x[2];},0);
    return '<h1 class="b">Reports</h1><p class="lead s">Training activity for the last six months (sample figures).</p>'+
    '<div class="grid g3">'+stat(hrs,'Training hours','#e33529','#f6f6ed')+stat(ses,'Sessions held','#afd8fb','#2b6786')+stat(S.adm.apps.length,'Applications received','#fff500')+'</div>'+
    '<div class="card" style="margin-top:16px"><div class="tablewrap"><table><thead><tr><th>Month</th><th>Training hours</th><th>Sessions</th></tr></thead><tbody>'+m.map(function(x){
      return '<tr><td><strong>'+x[0]+'</strong></td><td>'+x[1]+'</td><td>'+x[2]+'</td></tr>';}).join('')+
    '<tr><td><strong>Total</strong></td><td><strong>'+hrs+'</strong></td><td><strong>'+ses+'</strong></td></tr></tbody></table></div></div>';
  }
}};
function appTag(s){return '<span class="tag s '+(s==='Approved'?'t-ok':s==='Declined'?'t-mute':'t-warn')+'">'+s+'</span>';}

/* ---------- picker ---------- */
function picker(){
  return '<section class="pick"><p class="s" style="margin:0 0 18px;font-size:15px">Portals · Demo</p><h1 class="b">Choose your portal</h1>'+
  '<p class="s" style="margin:0;max-width:560px;font-size:14px;color:#1f4f68">This preview shows what each portal could look like, using sample data. No sign-in needed.</p><div class="cards">'+
  '<a href="#volunteer/overview" style="background:#2b6786;color:#f6f6ed;transform:rotate(-1.5deg)"><span class="ic" style="background:#fff500;color:#1d1d1d">'+ICON.user.replace('class="ico"','class="ico" style="width:44px;height:44px"')+'</span><span><span class="b" style="display:block;font-size:56px;line-height:0.9;margin-bottom:12px">Volunteers</span><span class="s" style="font-size:13px">Training, events, deployment status →</span></span></a>'+
  '<a href="#handler/dogs" style="background:#e33529;color:#f6f6ed;transform:rotate(1deg)"><span class="ic" style="background:#f6f6ed;color:#e33529">'+ICON.paw.replace('width="26" height="26"','width="46" height="46"')+'</span><span><span class="b" style="display:block;font-size:56px;line-height:0.9;margin-bottom:12px">K9 handlers</span><span class="s" style="font-size:13px">K9 profiles, health records, certifications →</span></span></a>'+
  '<a href="#admin/overview" style="background:#f6f6ed;color:#2b6786;transform:rotate(-0.5deg)"><span class="ic" style="background:#2b6786;color:#f6f6ed">'+ICON.clip.replace('class="ico"','class="ico" style="width:44px;height:44px"')+'</span><span><span class="b" style="display:block;font-size:56px;line-height:0.9;margin-bottom:12px">Administrators</span><span class="s" style="font-size:13px">Screening, resources, partners, reports →</span></span></a>'+
  '</div></section>';
}

/* ---------- router ---------- */
var app=document.getElementById('app'), rolesNav=document.getElementById('roles');
function render(){
  var parts=location.hash.slice(1).split('/'), role=ROLES[parts[0]]?parts[0]:null;
  rolesNav.innerHTML=Object.keys(ROLES).map(function(k){return '<a href="#'+k+'/'+ROLES[k].sections[0][0]+'" class="'+(k===role?'on':'')+'">'+ROLES[k].label+'</a>';}).join('')+(role?'<a href="#">Switch portal</a>':'');
  if(!role){app.innerHTML=picker();document.title='Portal (demo) · UPMV K9 Corps';return;}
  var R=ROLES[role], sec=R.sections.filter(function(s){return s[0]===parts[1];})[0]||R.sections[0];
  app.innerHTML='<div class="layout"><nav class="side s" style="background:'+R.color+'" aria-label="'+R.label+' sections"><div class="who"><div class="b">'+esc(R.who)+'</div><div class="s">'+esc(R.sub)+'</div></div>'+
    R.sections.map(function(s){return '<a href="#'+role+'/'+s[0]+'" class="'+(s===sec?'on':'')+'"'+(s===sec?' aria-current="page"':'')+'>'+(ICON[s[2]]||'')+s[1]+'</a>';}).join('')+
    '</nav><main class="main">'+V[role][sec[0]]()+'</main></div>';
  document.title=sec[1]+' · '+R.label+' portal (demo) · UPMV K9 Corps';
}
window.addEventListener('hashchange',function(){render();window.scrollTo(0,0);});

/* ---------- actions ---------- */
function find(list,id){return list.filter(function(x){return x.id===id;})[0];}
app.addEventListener('click',function(e){
  var b=e.target.closest('[data-act]'); if(!b) return;
  var act=b.dataset.act, id=b.dataset.id, x;
  if(act==='sign'||act==='unsign'){x=find(S.vol.sessions,id);x.signed=act==='sign';toast(x.signed?'Signed up for '+x.title:'Cancelled '+x.title);}
  else if(act==='reg'||act==='unreg'){x=find(S.vol.events,id);x.reg=act==='reg';toast(x.reg?'Registered for '+x.title:'Registration cancelled');}
  else if(act==='avail'){S.vol.available=!S.vol.available;toast(S.vol.available?'You are available for deployment':'Marked as not available');}
  else if(act==='approve'||act==='decline'||act==='undo'){x=find(S.adm.apps,id);x.status=act==='approve'?'Approved':act==='decline'?'Declined':'Pending';toast(x.name+': '+x.status);}
  else if(act==='filter'){S.filter=b.dataset.f;}
  else if(act==='renew'){toast('Demo: renewal request for '+dogName(b.dataset.dog)+' ('+b.dataset.name+') noted');return;}
  else if(act==='demo'){toast('Demo file: upload real documents in the full portal');return;}
  save();render();
});
app.addEventListener('submit',function(e){
  if(e.target.id!=='addHealth') return;
  e.preventDefault();
  var f=e.target, due=Math.max(0,Math.min(999,parseInt(f.due.value,10)||0));
  S.k9.health.push({dog:f.dog.value,day:0,type:f.type.value,note:f.note.value.trim().slice(0,60),due:due});
  save();render();toast('Health record added for '+dogName(f.dog.value));
});
document.getElementById('reset').addEventListener('click',function(){S=seed();save();render();toast('Demo data reset');});

render();
})();
