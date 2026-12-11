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
const artBlock=p=>`<div class="project-art ${p.art||''}${(p.cardImage||p.image)?' has-photo':''}">${(p.cardImage||p.image)?`<img src="${esc(p.cardImage||p.image)}" alt="${esc(p.title)} 미리보기" loading="lazy">`:(arts[p.art]||'')}${p.date?`<span class="art-date">${esc(p.date)}</span>`:''}${p.category?`<span class="art-cat">${esc(p.category)}</span>`:''}</div>`;
const hashtags=arr=>(Array.isArray(arr)&&arr.length)?`<div class="hashtags">${arr.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:'';
const nlBreak=v=>String(v).split(' · ').map(s=>esc(s)).join('<br>');
const achievement=p=>{const v=p.result||p.outcome;return v?`<div class="outcome-box"><span>성과</span><p>${nlBreak(v)}</p></div>`:'';};
const ghSvg=s=>`<svg viewBox="0 0 16 16" width="${s}" height="${s}" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.58.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.57.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`;
const ghLink=(p,s,cls)=>p.repo?`<a class="${cls}" href="${p.repo}" target="_blank" rel="noopener noreferrer" aria-label="GitHub 저장소" title="GitHub">${ghSvg(s)}</a>`:'';
const renderCards = list => list.map(p=>`<article class="project-card" data-project="${p.id}"${p.misc?' data-misc="true"':''} tabindex="0" aria-label="${esc(p.title)} 상세 보기" data-type="${p.type}" data-competition="${!!p.competition}" data-major="${(p.major||[]).join('|')}" data-detail="${(p.detail||[]).join('|')}">${artBlock(p)}<div class="project-content"><h3>${esc(p.title)}</h3><p class="description">${esc(p.subtitle||'')}</p>${achievement(p)}${hashtags(p.detail)}<div class="project-bottom">${p.repo?ghLink(p,17,'card-gh'):'<span style="font-size:10px;color:var(--muted)">프로젝트 기록</span>'}</div></div></article>`).join('');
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
const bodyBlocks=rows=>(Array.isArray(rows)&&rows.length)?rows.map(([t,c])=>t==='h'?`<h3>${esc(c)}</h3>`:t==='f'?`<div class="formula">${esc(c)}</div>`:`<p class="detail-p">${esc(c)}</p>`).join(''):'';
const classRow=p=>(p.detail&&p.detail.length)?`<div class="class-row">${p.detail.map(t=>`<span class="spec-chip">${esc(t)}</span>`).join('')}</div>`:'';
const pdfBlock=p=>{let items=[];if(p.docs&&p.docs.length)items=p.docs;else if(p.pdf)items=[{pdf:p.pdf,label:p.pdfLabel}];else if(p.deckUrl)items=[{url:p.deckUrl,label:p.pdfLabel}];if(!items.length)return'';const anyOpen=items.some(d=>d.open);return items.map((d,i)=>{const open=d.pdf||d.url,src=d.pdf?esc(d.pdf)+'#view=FitH':esc(d.url),lbl=esc(d.label||(d.pdf?'논문 PDF':'발표 자료')),isOpen=d.open||(!anyOpen&&i===0);return `<details class="paper-pdf"${isOpen?' open':''}><summary class="paper-pdf-head"><span class="pdf-badge">${lbl}</span><a href="${esc(open)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">새 탭에서 열기 ↗</a></summary><iframe class="paper-pdf-frame" src="${src}" title="${esc(p.title)} ${lbl}" loading="lazy"></iframe></details>`;}).join('');};
function dialogV2(p){
 const skills=p.skills||p.tags||[];
 const ach=achievement(p),tt=p.teamSize?`<span class="team-tag"><b>팀 구성</b>${esc(p.teamSize)}</span>`:'';
 const oRow=(ach||tt)?`<div class="outcome-row">${ach||'<span class="outcome-spacer"></span>'}${tt}</div>`:'';
 return `${artBlock(p)}<div class="dialog-head"><h2 id="dialog-title">${esc(p.title)}</h2>${ghLink(p,24,'dialog-gh')}</div><p class="dialog-benefit">${esc(p.subtitle||'')}</p>${oRow}${hashtags(p.detail)}${(p.myRole||p.role)?`<div class="role-block"><span class="role-k">내 역할</span><p>${esc(p.myRole||p.role)}</p></div>`:''}${pdfBlock(p)}${p.problem&&p.problem!=='보완 필요'?'<h3>문제 제시</h3><p class="detail-p">'+esc(p.problem)+'</p>':''}${p.features&&p.features.length?'<h3>핵심 기능</h3>'+bulletList(p.features):''}${p.impact&&p.impact!=='보완 필요'?'<h3>사회 기여 · 경제적 이득</h3><p class="detail-p">'+esc(p.impact)+'</p>':''}${skills.length?`<h3>기술 스택</h3>${hashtags(skills)}`:''}${p.troubleshooting&&p.troubleshooting.length?'<h3>집중한 문제 · 트러블슈팅</h3>'+bulletList(p.troubleshooting):''}${linkList(p)}`;
}
function dialogLegacy(p){
 return `<p class="dialog-meta">${esc(p.date)} / ${esc(p.status)}</p><h2 id="dialog-title">${esc(p.title)}</h2><p class="dialog-summary">${esc(p.summary)}</p>${classRow(p)}${pdfBlock(p)}<div class="outcome-box"><span>성과 · ${esc(p.outcome_kind)}</span><p>${nlBreak(p.outcome)}</p></div>${hashtags(p.tags)}${p.metrics?`<div class="project-metrics">${p.metrics.map(([value,label])=>`<div><strong>${esc(value)}</strong><span>${esc(label)}</span></div>`).join('')}</div>`:''}${p.body?bodyBlocks(p.body):(p.sections||[]).map(([title,text])=>`<h3>${esc(title)}</h3><p class="detail-p">${esc(text)}</p>`).join('')}${linkList(p)}`;
}
const dialog=document.querySelector('#project-dialog');let lastTrigger=null;
document.querySelector('main').addEventListener('click',event=>{if(event.target.closest('a'))return;const btn=event.target.closest('[data-project]');if(!btn)return;const p=projects.find(p=>p.id===btn.dataset.project);lastTrigger=btn;
 document.querySelector('#dialog-content').innerHTML=p.category?dialogV2(p):dialogLegacy(p);
 if(window.katex)document.querySelectorAll('#dialog-content .formula').forEach(function(el){try{katex.render(el.textContent,el,{displayMode:true,throwOnError:false});}catch(e){}});
 dialog.showModal();dialog.scrollTop=0;document.body.classList.add('dialog-open');
});
document.querySelector('main').addEventListener('keydown',event=>{if(event.key!=='Enter'&&event.key!==' ')return;const card=event.target.closest('.project-card[data-project]');if(!card||event.target.closest('a'))return;event.preventDefault();card.click();});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');lastTrigger?.focus()});
const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 열기')}));
document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('20232861@kookmin.ac.kr');status.textContent='복사했습니다.'}catch{status.textContent='이메일 주소를 선택해 복사해 주세요.'}setTimeout(()=>{status.textContent=''},4500)});
fetch('data/projects.json',{cache:'no-store'}).then(r=>r.json()).then(d=>{projects=d;(window.__labReady||Promise.resolve()).then(function(){if(window.__lab&&window.__lab.pinned&&window.pinOrder)projects=window.pinOrder(projects,window.__lab.pinned);renderAll();if(window.observeReveals)window.observeReveals();});}).catch(e=>console.error('projects load failed',e));
function renderReviews(groups){const el=document.querySelector('#review-list');if(!el)return;const rvItem=p=>{const chips=[];if(p.video)chips.push(['영상',p.video]);if(p.blog)chips.push(['글',p.blog]);const title=chips.length?esc(p.title):(p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)} ↗</a>`:esc(p.title));const chipHtml=chips.length?`<span class="rv-links">${chips.map(([l,u])=>`<a class="rv-chip" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${l} ↗</a>`).join('')}</span>`:'';const meta=esc([p.authors,p.year].filter(Boolean).join(', '));const tgt=p.target?`<span class="rv-tag">${esc(p.target)}</span>`:'';const desc=p.desc?`<p class="rv-desc">${esc(p.desc)}</p>`:'';return `<li><div class="rv-title">${p.abbrev?`<b>${esc(p.abbrev)}</b>`:''}${title}${tgt}${chipHtml}</div>${meta?`<div class="rv-meta">${meta}</div>`:''}${desc}</li>`;};el.innerHTML=groups.map(g=>`<div class="review-group"><div class="review-group-head"><h3>${esc(g.venue)}</h3>${g.blog?`<a class="rv-chip" href="${esc(g.blog)}" target="_blank" rel="noopener noreferrer">리뷰 글 ↗</a>`:''}</div><ol>${(g.papers||[]).map(rvItem).join('')}</ol></div>`).join('');}
fetch('data/reviews.json',{cache:'no-store'}).then(r=>r.json()).then(g=>{renderReviews(g);if(window.observeReveals)window.observeReveals();}).catch(()=>{});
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
  var textL=['.monogram','.monogram span','.eyebrow','.research-number','.text-button','.highlight-bar b','.highlight-bar a p span','.project-bottom button','.project-bottom a','.inline-link','.document-list a','.activity-role','.timeline time','.qualification-code','.qualification-card time','.dialog-benefit','.feature-list b','.outcome-box>span','.role-k','.team-tag b','.review-group-head h3','.rv-title a','.rv-title b','.file-icon','.hero-statement em','.tags span','.spec-chip','.cat-badge','.card-cat','.rv-chip','.lab-ribbon'];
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
  // ----- background tinting (light mode only; dark mode keeps its own palette) -----
  var H=r2hsl.apply(null,h2r(hex))[0],T=function(L,S){return hsl2h(H,S,L);},nd='html:not(.dark) ',RGB=h2r(hex),sh=function(al){return 'rgba('+RGB[0]+','+RGB[1]+','+RGB[2]+','+al+')';};
  c.push('html:not(.dark){--paper:'+T(97.5,62)+';--line:'+T(87,30)+';--green:'+a+';--muted:'+T(46,22)+';--ink:'+T(15,20)+'}');
  c.push('html.dark{--green:'+bright+'}');
  c.push(nd+'.connect-icon{background:'+T(94,52)+';color:'+a+'}');
  c.push(nd+'.connect-arrow{color:'+a+'}');
  c.push('html.dark .connect-icon,html.dark .connect-arrow{color:'+bright+'}');
  c.push(nd+'.connect-card:hover{border-color:'+T(78,42)+';box-shadow:0 8px 24px '+sh('.1')+'}');
  c.push(nd+'.site-header nav a:hover{color:'+ah+'}');
  c.push(nd+'.project-card:hover{box-shadow:0 8px 24px '+sh('.14')+'}');
  c.push(nd+'.to-top{box-shadow:0 6px 20px '+sh('.3')+'}');
  c.push(nd+'.to-top.show:hover{box-shadow:0 10px 26px '+sh('.4')+'}');
  c.push(nd+'.portrait-frame{box-shadow:0 9px 25px '+sh('.18')+';border-color:'+T(94,45)+'}');
  c.push('html.dark .portrait-frame{border-color:'+T(18,22)+'}');
  c.push(nd+'.research-visual{box-shadow:8px 10px 0 '+T(90,55)+'}');
  c.push('html.dark .research-visual{box-shadow:8px 10px 0 '+ax+'}');
  c.push(nd+'.projects-section{background:'+T(93,64)+'}');
  c.push(nd+'.project-art,'+nd+'.project-art.match,'+nd+'.project-art.language,'+nd+'.project-art.sign,'+nd+'.project-art.research,'+nd+'.project-art.financial,'+nd+'.project-art.customs,'+nd+'.project-art.software{background:'+T(87,62)+'}');
  c.push(nd+'.activity-card,'+nd+'.file-icon,'+nd+'.menu-toggle{background:'+T(97,52)+'}');
  c.push(nd+'.chart-panel,'+nd+'.qualification-card,'+nd+'.detail-note{background:'+T(94,58)+'}');
  c.push(nd+'.spec-chip,'+nd+'.card-cat,'+nd+'.cat-badge,'+nd+'.tags span,'+nd+'.team-tag,'+nd+'.rv-chip,'+nd+'.hashtags span{background:'+T(94,50)+'}');
  c.push(nd+'.segmented{background:'+T(94,55)+';border-color:'+T(84,34)+'}');
  c.push(nd+'.cat-badge.alt{background:'+T(91,60)+'}');
  c.push(nd+'.hero-statement em{background:linear-gradient(transparent 72%,'+T(83,60)+' 72%)}');
  c.push('html.dark .hero-statement em{background:linear-gradient(transparent 72%,'+sh('.3')+' 72%)}');
  c.push(nd+'.research-grid article{border-top-color:'+T(68,58)+'}');
  c.push('html.dark .research-grid article{border-top-color:'+sh('.5')+'}');
  c.push('dialog::backdrop{background:'+T(13,45)+'cc}');
  c.push(nd+'.spec-grid>div{background:none;border:0;padding:4px 2px}');
  c.push(nd+'.spec-grid>div>p{color:'+T(24,14)+'}');
  c.push(nd+'.tags span,'+nd+'.rv-chip,'+nd+'.spec-chip,'+nd+'.detail-links a,'+nd+'.menu-toggle,'+nd+'.paper-pdf-head a{border-color:'+T(82,34)+'}');
  c.push(nd+'.project-card{border-color:'+T(87,26)+'}');
  c.push(nd+'.feature-list li{border-bottom-color:'+T(88,24)+'}');
  c.push(nd+'.hashtags span{color:'+a+'}');c.push('html.dark .hashtags span{color:'+bright+'}');
  c.push(nd+'#misc-toggle{color:'+a+'}');
  c.push(nd+'.dot{box-shadow:0 0 0 4px '+T(88,42)+'}');
  c.push('.contact-section .eyebrow,.contact-github,#copy-status{color:'+T(86,52)+'}');
  c.push('.contact-actions>a{border-bottom-color:'+T(72,45)+'}');
  c.push('.contact-actions button{color:'+T(90,35)+';border-color:'+T(72,40)+'}');
  c.push(nd+'.paper-pdf-head{background:'+T(95,55)+'}');
  c.push(nd+'.pdf-badge,'+nd+'.paper-pdf-head a{color:'+a+'}');
  c.push(nd+'.paper-pdf-head a{border-color:'+T(82,42)+'}');
  try{var fav='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="'+a+'"/><text x="13" y="44" font-family="Georgia,serif" font-size="39" fill="#fff8e8">el</text><circle cx="50" cy="46" r="4" fill="'+T(80,55)+'"/></svg>';var fl=document.querySelector('link[rel="icon"]');if(fl)fl.href='data:image/svg+xml,'+encodeURIComponent(fav);}catch(e){}
  var st=document.getElementById('lab-accent');if(!st){st=document.createElement('style');st.id='lab-accent';document.head.appendChild(st);}
  st.textContent=c.join('\n');
 }
 window.__applyAccent=applyAccent;
 var slug=new URLSearchParams(location.search).get('lab');
 var tok=(slug||'').replace(/[^a-z0-9_-]/gi,'');
 window.__labReady=(!tok)?Promise.resolve():fetch('data/l/'+tok+'.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(lab){
  if(!lab)return;
  window.__lab=lab;
  if(lab.accent)applyAccent(lab.accent);
  var eb=document.querySelector('.hero .eyebrow');if(eb&&lab.eyebrow)eb.innerHTML='<span class="dot"></span> '+esc(lab.eyebrow);
  var intro=document.querySelector('.hero-intro');if(intro&&lab.intro)intro.textContent=lab.intro;
  if(lab.ribbon){var hc=document.querySelector('.hero-copy');if(hc&&!document.querySelector('.lab-ribbon')){var r=document.createElement('div');r.className='lab-ribbon';r.textContent=lab.ribbon;hc.insertBefore(r,hc.firstChild);}}
  if(lab.title)document.title=lab.title;
  if(lab.cv){var cvb=document.querySelector('#cv-dl');if(cvb){cvb.href=lab.cv;cvb.setAttribute('download','이은진_CV.pdf');}}
  if(lab.ri&&lab.ri.length){var rg=document.querySelector('.research-grid');if(rg)rg.innerHTML=lab.ri.map(function(r,i){return '<article><span class="research-number">'+('0'+(i+1)).slice(-2)+'</span><h3>'+esc(r[0])+'</h3><p>'+esc(r[1])+'</p><div class="tags">'+((r[2]||[]).map(function(t){return '<span>'+esc(t)+'</span>';}).join(''))+'</div></article>';}).join('');}
 }).catch(function(){});
})();
(function(){var b=document.querySelector('#to-top');if(!b)return;b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});if(location.hash!=='#home'){if(history.pushState)history.pushState(null,'','#home');else location.hash='home';}});var toggle=function(){var y=window.pageYOffset||document.documentElement.scrollTop;if(y>window.innerHeight*0.6)b.classList.add('show');else b.classList.remove('show');};window.addEventListener('scroll',toggle,{passive:true});window.addEventListener('resize',toggle);toggle();})();
