let projects = [];

const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const graphArt='<svg viewBox="0 0 450 150" aria-hidden="true"><g stroke="currentColor" opacity=".35" fill="none"><path d="M50 75L160 30L265 75L380 38L400 115L265 75L155 120L50 75L380 38M160 30L155 120M155 120L400 115"/></g><g fill="currentColor" opacity=".7"><circle cx="50" cy="75" r="7"/><circle cx="160" cy="30" r="6"/><circle cx="155" cy="120" r="6"/><circle cx="380" cy="38" r="8"/><circle cx="400" cy="115" r="7"/></g><circle cx="265" cy="75" r="24" fill="none" stroke="currentColor"/><circle cx="265" cy="75" r="6" fill="currentColor"/><circle cx="265" cy="75" r="40" fill="none" stroke="currentColor" stroke-dasharray="2 6" opacity=".4"/></svg>';
const arts={match:graphArt,research:graphArt,language:'<div class="art-word">SFT <span style="font-size:24px;opacity:.5">→</span> DPO<small>ALIGNING A CONVERSATION</small></div>',financial:'<svg viewBox="0 0 450 150" aria-hidden="true"><g fill="none" stroke="#b48457" opacity=".3"><path d="M45 125H405M45 90H405M45 55H405M45 20H405"/></g><path d="M45 105L100 80L155 95L215 60L275 65L335 33L405 20" fill="none" stroke="#ad5a26" stroke-width="2"/><g fill="#ad5a26"><circle cx="100" cy="80" r="4"/><circle cx="215" cy="60" r="4"/><circle cx="335" cy="33" r="4"/></g><text x="290" y="130" fill="#93623d" font-size="10" font-family="monospace">PERSONAL PORT COLOR</text></svg>',sign:'<svg viewBox="0 0 450 150" aria-hidden="true"><g fill="none" stroke="#bd7740"><path d="M225 47V86L189 120M225 86L256 120M225 58L187 75L152 37M225 58L263 78L297 44M152 37L142 21M152 37L153 16M152 37L165 20M297 44L290 26M297 44L300 22M297 44L312 29" stroke-width="2"/><circle cx="225" cy="29" r="17"/></g><g fill="#984c1a"><circle cx="225" cy="58" r="4"/><circle cx="187" cy="75" r="4"/><circle cx="263" cy="78" r="4"/><circle cx="225" cy="86" r="4"/><circle cx="152" cy="37" r="4"/><circle cx="297" cy="44" r="4"/></g><text x="28" y="84" font-size="11" fill="#92643c" font-family="monospace">LANGUAGE</text><text x="340" y="84" font-size="11" fill="#92643c" font-family="monospace">MOTION</text></svg>',customs:'<div class="art-word" style="color:#b76536">HS <span style="font-size:30px;opacity:.55">/</span> Code<small>FROM DESCRIPTION TO CLASSIFICATION</small></div>',software:'<div class="art-word" style="color:#a36527">Portfolio OS<small>ONE RECORD, MANY POSSIBILITIES</small></div>'};
arts.moa='<div class="art-word" style="color:#a36527">모아<small>LOCAL FILES · HUMAN APPROVAL</small></div>';
arts.vehicle='<div class="art-word" style="color:#9a4d25">Hy! mate<small>VEHICLE SIGNAL · DRIVE REPORT</small></div>';
arts.mdae='<div class="art-word" style="color:#a3561f">Dual-Tower AE<small>MASKED · BILATERAL COLD-START</small></div>';
arts.feduf='<div class="art-word" style="color:#9a4d25">Unlearning<small>FEDERATED · FOOTPRINT REMOVAL</small></div>';
arts.musicrec='<div class="art-word" style="color:#a85a24">♪ Rec<small>SONG × MEMBER MATCHING</small></div>';
arts.crawl='<div class="art-word" style="color:#8f5a2a">Crawl<small>MULTI-PLATFORM · ONE SCHEMA</small></div>';
arts.timetable='<div class="art-word" style="color:#a36527">Timetable<small>EXCEL → SCHEDULE</small></div>';
arts.recreation='<div class="art-word" style="color:#a9521f">Quiz Night<small>EVENT · TEAM SCORES</small></div>';
arts.xai6='<div class="art-word" style="color:#9a5a26">Transformer<small>X:AI 6TH · U-NET</small></div>';
arts.xai7='<div class="art-word" style="color:#9a5a26">Attention<small>X:AI 7TH · TRANSFORMER·YOLO</small></div>';
arts.cicd='<div class="art-word" style="color:#8f5a2a">CI / CD<small>FLASK · DOCKER · ACTIONS</small></div>';
arts.recipe='<div class="art-word" style="color:#a85a24">Yakisoba<small>ONE-PAN RECIPE WEB</small></div>';
arts.blackjack='<div class="art-word" style="color:#a36527">21<small>PYTHON LEARNING · CONSOLE GAME</small></div>';
arts.chiikawa='<div class="art-word" style="color:#c0392b">To-do ✓<small>AGENT ORCHESTRATION · TO-DO</small></div>';
arts.dodumrun='<div class="art-word" style="color:#7c001a">도둠런<small>AI RUNNING INSOLE · BACKEND</small></div>';
const grid=document.querySelector('#project-grid');
const renderCards = list => list.map((p,i)=>`<article class="project-card" data-project="${p.id}"${p.misc?' data-misc="true"':''} tabindex="0" aria-label="${esc(p.title)} 상세 보기" data-type="${p.type}" data-competition="${!!p.competition}" data-major="${(p.major||[]).join('|')}" data-detail="${(p.detail||[]).join('|')}"><div class="project-art ${p.art}${(p.cardImage||p.image)?' has-photo':''}">${(p.cardImage||p.image)?`<img src="${esc(p.cardImage||p.image)}" alt="${esc(p.title)} 미리보기" loading="lazy">`:arts[p.art]}<span class="art-label">${esc(p.label)}</span><span class="art-id">${p.kind==='research'?'RESEARCH':'PROJECT'} ${String(i+1).padStart(2,'0')}</span></div><div class="project-content"><div class="project-topline"><span>${esc(p.date)}</span><span class="status">${esc(p.status)}</span></div>${p.category?`<span class="card-cat">${esc(p.category)}</span>`:''}<h3>${esc(p.title)}</h3><p class="description">${esc(p.subtitle)}</p><p class="role-line"><b>기여</b>${esc(p.role)}</p><div class="outcome-box"><span>성과 · ${esc(p.outcome_kind)}</span><p>${esc(p.outcome)}</p></div><div class="tags">${(p.detail||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="project-bottom">${p.repo?`<a href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`:'<span style="font-size:10px;color:var(--muted)">프로젝트 기록</span>'}</div></div></article>`).join('');
function renderAll(){const allProj=projects.filter(p=>p.kind==='project'),res=projects.filter(p=>p.kind==='research');const proj=[...allProj.filter(p=>!p.misc),...allProj.filter(p=>p.misc)];grid.innerHTML=renderCards(proj);
document.querySelector('#research-experience-grid').innerHTML=renderCards(res);const set=(sel,txt)=>{const el=document.querySelector(sel);if(el)el.textContent=txt};set('#tab-projects span',proj.length);set('#tab-research span',res.length);applyFilters();}
let detSel='all',miscExpanded=false;
function applyFilters(){let count=0;grid.querySelectorAll('.project-card').forEach(card=>{const details=(card.dataset.detail||'').split('|').filter(Boolean);const matchCat=(detSel==='all'||details.includes(detSel));const isMisc=card.dataset.misc==='true';const show=matchCat&&(!isMisc||detSel!=='all'||miscExpanded);card.hidden=!show;if(show){count++;if(isMisc)card.classList.add('in');}});const mt=grid.querySelectorAll('.project-card[data-misc]').length,mb=document.querySelector('#misc-toggle');if(mb){mb.hidden=!(detSel==='all'&&mt>0);mb.setAttribute('aria-expanded',miscExpanded?'true':'false');mb.textContent=miscExpanded?'기타 프로젝트 접기 ▲':('기타 프로젝트 '+mt+'개 더보기 ▾');}const pc=document.querySelector('#project-count');if(pc)pc.textContent=count+' projects';}
document.querySelectorAll('[data-detail]').forEach(btn=>btn.addEventListener('click',()=>{detSel=btn.dataset.detail;document.querySelectorAll('[data-detail]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',b===btn?'true':'false')});applyFilters();}));
(function(){const b=document.querySelector('#misc-toggle');if(b)b.addEventListener('click',()=>{miscExpanded=!miscExpanded;applyFilters();});})();
const workTabs=document.querySelectorAll('.work-tabs [data-tab]');
const workPanels={projects:document.querySelector('#projects-panel'),research:document.querySelector('#research-panel')};
function switchWorkTab(name){if(!workPanels[name])return;workTabs.forEach(t=>{const on=t.dataset.tab===name;t.classList.toggle('active',on);t.setAttribute('aria-selected',on?'true':'false')});Object.entries(workPanels).forEach(([k,el])=>{if(el)el.hidden=k!==name})}
workTabs.forEach(t=>t.addEventListener('click',()=>switchWorkTab(t.dataset.tab)));
document.querySelectorAll('[data-gototab]').forEach(a=>a.addEventListener('click',()=>switchWorkTab(a.dataset.gototab)));
document.querySelectorAll('[data-rseg]').forEach(btn=>btn.addEventListener('click',()=>{const v=btn.dataset.rseg;document.querySelectorAll('[data-rseg]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',b===btn?'true':'false')});const rv=document.querySelector('#research-view'),vv=document.querySelector('#reviews-view');if(rv)rv.hidden=v!=='research';if(vv)vv.hidden=v!=='reviews';}));
const todoHtml='<span class="todo">보완 필요</span>';
const fieldVal=v=>(!v||v==='보완 필요')?todoHtml:esc(v);
const linkList=p=>`<div class="detail-links">${p.links.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}</div>`;
const bulletList=rows=>(Array.isArray(rows)&&rows.length)?`<ul class="feature-list">${rows.map(([t,d])=>`<li><b>${esc(t)}</b>${esc(d)}</li>`).join('')}</ul>`:todoHtml;
const classRow=p=>(p.detail&&p.detail.length)?`<div class="class-row">${p.detail.map(t=>`<span class="spec-chip">${esc(t)}</span>`).join('')}</div>`:'';
const pdfBlock=p=>{let items=[];if(p.docs&&p.docs.length)items=p.docs;else if(p.pdf)items=[{pdf:p.pdf,label:p.pdfLabel}];else if(p.deckUrl)items=[{url:p.deckUrl,label:p.pdfLabel}];if(!items.length)return'';return items.map(d=>{const open=d.pdf||d.url,src=d.pdf?esc(d.pdf)+'#view=FitH':esc(d.url),lbl=esc(d.label||(d.pdf?'논문 PDF':'발표 자료'));return `<div class="paper-pdf"><div class="paper-pdf-head"><span class="pdf-badge">📄 ${lbl}</span><a href="${esc(open)}" target="_blank" rel="noopener noreferrer">새 탭에서 열기 ↗</a></div><iframe class="paper-pdf-frame" src="${src}" title="${esc(p.title)} ${lbl}" loading="lazy"></iframe></div>`;}).join('');};
function dialogV2(p){
 const specs=[['성과 · 결과',p.result?esc(p.result):'<span class="todo">X</span>'],['팀 구성',fieldVal(p.teamSize)],['내 역할',fieldVal(p.myRole||p.role)],['기술 스킬',`<span class="skill-row">${(p.skills||p.tags).map(s=>`<span class="spec-chip">${esc(s)}</span>`).join('')}</span>`]];
 return `<div class="dialog-tags-top"><span class="cat-badge">${esc(p.category)}</span>${p.competition?'<span class="cat-badge alt">대회·공모전</span>':''}</div><h2 id="dialog-title">${esc(p.title)}</h2><p class="dialog-benefit">${esc(p.benefitName||p.subtitle)}</p>${classRow(p)}${pdfBlock(p)}<div class="spec-grid">${specs.map(([k,v])=>`<div><span>${k}</span><p>${v}</p></div>`).join('')}</div>${p.contributions?`<h3>개인 기여</h3>${bulletList(p.contributions)}`:''}<h3>문제 제시</h3><p class="detail-p">${fieldVal(p.problem)}</p><h3>사회 기여 · 경제적 이득</h3><p class="detail-p">${fieldVal(p.impact)}</p><h3>핵심 기능</h3>${bulletList(p.features)}<h3>집중한 문제 · 트러블슈팅</h3>${bulletList(p.troubleshooting)}${linkList(p)}`;
}
function dialogLegacy(p){
 return `<p class="dialog-meta">${esc(p.date)} / ${esc(p.status)}</p><h2 id="dialog-title">${esc(p.title)}</h2><p class="dialog-summary">${esc(p.summary)}</p>${classRow(p)}${pdfBlock(p)}<div class="outcome-box"><span>성과 · ${esc(p.outcome_kind)}</span><p>${esc(p.outcome)}</p></div><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${p.metrics?`<div class="project-metrics">${p.metrics.map(([value,label])=>`<div><strong>${esc(value)}</strong><span>${esc(label)}</span></div>`).join('')}</div>`:''}${p.sections.map(([title,text])=>`<h3>${esc(title)}</h3><p class="detail-p">${esc(text)}</p>`).join('')}${linkList(p)}`;
}
const dialog=document.querySelector('#project-dialog');let lastTrigger=null;
document.querySelector('main').addEventListener('click',event=>{if(event.target.closest('a'))return;const btn=event.target.closest('[data-project]');if(!btn)return;const p=projects.find(p=>p.id===btn.dataset.project);lastTrigger=btn;
 document.querySelector('#dialog-content').innerHTML=p.category?dialogV2(p):dialogLegacy(p);
 dialog.showModal();dialog.scrollTop=0;document.body.classList.add('dialog-open');
});
document.querySelector('main').addEventListener('keydown',event=>{if(event.key!=='Enter'&&event.key!==' ')return;const card=event.target.closest('.project-card[data-project]');if(!card||event.target.closest('a'))return;event.preventDefault();card.click();});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');lastTrigger?.focus()});
const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 열기')}));
document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('20232861@kookmin.ac.kr');status.textContent='복사했습니다.'}catch{status.textContent='이메일 주소를 선택해 복사해 주세요.'}setTimeout(()=>{status.textContent=''},4500)});
(function(){
 var apply=function(d){projects=d;(window.__labReady||Promise.resolve()).then(function(){if(window.__lab&&window.__lab.pinned&&window.pinOrder)projects=window.pinOrder(projects,window.__lab.pinned);renderAll();if(window.observeReveals)window.observeReveals();});};
 var pv=null;try{if(/[?&]preview=1/.test(location.search))pv=JSON.parse(localStorage.getItem('pf_preview')||'null');}catch(e){}
 if(pv&&Array.isArray(pv)&&pv.length){document.documentElement.classList.add('preview-mode');var b=document.createElement('div');b.className='preview-banner';b.innerHTML='👁 미리보기 모드 · 저장되지 않은 편집본입니다 <a href="./">실제 사이트 ↗</a>';document.body.appendChild(b);apply(pv);}
 else fetch('data/projects.json',{cache:'no-store'}).then(r=>r.json()).then(apply).catch(e=>console.error('projects load failed',e));
})();
function renderReviews(groups){const el=document.querySelector('#review-list');if(!el)return;const rvItem=p=>{const chips=[];if(p.video)chips.push(['영상',p.video]);if(p.blog)chips.push(['글',p.blog]);const title=chips.length?esc(p.title):(p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)} ↗</a>`:esc(p.title));const chipHtml=chips.length?`<span class="rv-links">${chips.map(([l,u])=>`<a class="rv-chip" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${l} ↗</a>`).join('')}</span>`:'';const meta=esc([p.authors,p.year].filter(Boolean).join(', '));return `<li><div class="rv-title">${p.abbrev?`<b>${esc(p.abbrev)}</b>`:''}${title}${chipHtml}</div>${meta?`<div class="rv-meta">${meta}</div>`:''}</li>`;};el.innerHTML=groups.map(g=>`<div class="review-group"><div class="review-group-head"><h3>${esc(g.venue)}</h3><span>${esc([g.date,g.note].filter(Boolean).join(' · '))}</span></div><ol>${(g.papers||[]).map(rvItem).join('')}</ol></div>`).join('');}
fetch('data/reviews.json',{cache:'no-store'}).then(r=>r.json()).then(g=>{renderReviews(g);if(window.observeReveals)window.observeReveals();}).catch(()=>{});
(function(){const root=document.documentElement,b=document.querySelector('#theme-toggle');if(!b)return;const sync=()=>{b.textContent=root.classList.contains('dark')?'☀':'🌙';};sync();b.addEventListener('click',()=>{const dark=!root.classList.contains('dark');root.classList.toggle('dark',dark);try{localStorage.setItem('pf_theme',dark?'dark':'light')}catch(e){}sync();});})();
(function(){if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:0.08,rootMargin:'0px 0px -40px 0px'});window.observeReveals=function(){document.querySelectorAll('.section-heading,.project-card,.activity-card,.review-group,.research-grid>article,.timeline li,.highlight-bar>div,.highlight-bar>a,.qualification-card,.document-list article,.journey-intro,.experiment-info,.chart-panel').forEach(el=>{if(!el.dataset.rev){el.dataset.rev='1';el.classList.add('reveal');io.observe(el);}});};window.observeReveals();})();
/* ===== Lab router (?lab=slug): accent color + intro + pinned projects ===== */
window.pinOrder=function(arr,ids){var set=new Set(ids),pin=[],rest=[];arr.forEach(function(p){(p.kind==='project'&&set.has(p.id)?pin:rest).push(p);});pin.sort(function(a,b){return ids.indexOf(a.id)-ids.indexOf(b.id);});return pin.concat(rest);};
(function(){
 function h2r(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c;}).join('');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
 function r2hsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h,s,l=(mx+mn)/2;if(mx===mn){h=s=0;}else{var d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);switch(mx){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}h/=6;}return[h*360,s*100,l*100];}
 function hsl2h(h,s,l){h/=360;s/=100;l/=100;var r,g,b;if(s===0){r=g=b=l;}else{var f=function(p,q,t){if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};var q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;r=f(p,q,h+1/3);g=f(p,q,h);b=f(p,q,h-1/3);}var t=function(x){return('0'+Math.round(x*255).toString(16)).slice(-2);};return'#'+t(r)+t(g)+t(b);}
 function dL(hex,d){var a=r2hsl.apply(null,h2r(hex));return hsl2h(a[0],a[1],Math.max(0,Math.min(100,a[2]+d)));}
 function setL(hex,L,ds){var a=r2hsl.apply(null,h2r(hex));return hsl2h(a[0],Math.max(0,Math.min(100,a[1]+(ds||0))),Math.max(0,Math.min(100,L)));}
 function applyAccent(hex){
  var a=hex,ad=dL(hex,-16),ah=dL(hex,8),ax=dL(hex,-32),bright=setL(hex,70,8),fill=setL(hex,56,0);
  var textL=['.monogram','.eyebrow','.research-number','.text-button','.highlight-bar b','.highlight-bar a p span','.project-bottom button','.project-bottom a','.inline-link','.document-list a','.activity-role','.timeline time','.qualification-code','.qualification-card time','.dialog-benefit','.feature-list b','.outcome-box>span','.spec-grid>div>span','.review-group-head h3','.rv-title a','.rv-title b','.file-icon','.hero-statement em','.tags span','.spec-chip','.cat-badge','.card-cat','.rv-chip','.lab-ribbon'];
  var c=[];
  c.push(textL.join(',')+'{color:'+a+'}');
  c.push('html.dark '+textL.join(',html.dark ')+'{color:'+bright+'}');
  c.push('.primary{background:'+a+';box-shadow:0 5px 0 '+ad+'}.primary:hover{background:'+ah+';box-shadow:0 7px 0 '+ad+'}');
  c.push('.segmented button.active,.filters .active{background:'+a+';box-shadow:0 2px 0 '+ad+'}');
  c.push('html.dark .segmented button.active,html.dark .filters .active{background:'+fill+'}');
  c.push('.work-tabs button.active{color:'+a+';border-bottom-color:'+a+'}html.dark .work-tabs button.active{color:'+bright+';border-bottom-color:'+bright+'}');
  c.push('.dot{background:'+a+'}.status:before{background:'+a+'}.timeline li>div:before{background:'+a+'}.feature-list li:before{color:'+a+'}');
  c.push('html.dark .dot,html.dark .status:before,html.dark .timeline li>div:before{background:'+fill+'}');
  c.push('.bar-row:first-child .bar-fill{background:'+a+'}.bar-fill{background:'+ah+'}');
  c.push('.research-visual{background:linear-gradient(150deg,'+ah+','+a+' 55%,'+ax+')}');
  c.push('.contact-section{background:linear-gradient(120deg,'+a+','+ax+')}');
  c.push('.detail-note{border-left-color:'+a+'}');
  c.push('.project-art .art-word{color:'+a+'!important}html.dark .project-art .art-word{color:'+bright+'!important}');
  var st=document.getElementById('lab-accent');if(!st){st=document.createElement('style');st.id='lab-accent';document.head.appendChild(st);}
  st.textContent=c.join('\n');
 }
 window.__applyAccent=applyAccent;
 var slug=new URLSearchParams(location.search).get('lab');
 window.__labReady=(!slug)?Promise.resolve():fetch('data/labs.json',{cache:'no-store'}).then(function(r){return r.json();}).then(function(labs){
  var lab=(labs||[]).find(function(x){return x.slug===slug;});
  if(!lab)return;
  window.__lab=lab;
  if(lab.accent)applyAccent(lab.accent);
  var eb=document.querySelector('.hero .eyebrow');if(eb&&lab.eyebrow)eb.innerHTML='<span class="dot"></span> '+esc(lab.eyebrow);
  var intro=document.querySelector('.hero-intro');if(intro&&lab.intro)intro.textContent=lab.intro;
  if(lab.ribbon){var hc=document.querySelector('.hero-copy');if(hc&&!document.querySelector('.lab-ribbon')){var r=document.createElement('div');r.className='lab-ribbon';r.textContent=lab.ribbon;hc.insertBefore(r,hc.firstChild);}}
  if(lab.title)document.title=lab.title;
 }).catch(function(){});
})();
(function(){var b=document.querySelector('#to-top');if(!b)return;b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});if(location.hash!=='#home'){if(history.pushState)history.pushState(null,'','#home');else location.hash='home';}});var toggle=function(){var y=window.pageYOffset||document.documentElement.scrollTop;if(y>window.innerHeight*0.6)b.classList.add('show');else b.classList.remove('show');};window.addEventListener('scroll',toggle,{passive:true});window.addEventListener('resize',toggle);toggle();})();
