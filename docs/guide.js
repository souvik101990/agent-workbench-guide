
const data = JSON.parse(document.getElementById('data').textContent);
const $ = id => document.getElementById(id);
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button = (s,selected) => {const b=document.createElement('button'); b.type='button'; b.textContent=s; b.setAttribute('aria-pressed',String(selected)); return b;};
function selectButtons(id,names,selected,action,style){const box=$(id);if(!box.children.length){names.forEach(s=>{const b=button(s,s===selected);if(style)b.className=style;b.onclick=()=>action(s);box.append(b);});}for(const b of box.children)b.setAttribute('aria-pressed',String(b.textContent===selected));}
function actor(name){selectButtons('actorButtons',data.actors.map(x=>x.name),name,actor,'node');const a=data.actors.find(x=>x.name===name);$('actorDetail').innerHTML='<div class="eyebrow">'+esc(a.role)+'</div><h2>'+esc(a.name)+'</h2><p>'+esc(a.does)+'</p><p class="fact"><b>Shared context</b><br>'+esc(a.reads)+'</p><p><b>Example</b><br>'+esc(a.example)+'</p>';}
actor('Hermes');
const records=[
['Project rules','AGENTS.md','The workspace map leads to repository rules, then the product’s contract.'],
['Reusable procedures','Published skills','A reviewed Homelab revision becomes the shared snapshot that each harness discovers.'],
['Owner preferences','Shared memory','One writer journals facts and regenerates the summary that agents read.'],
['Task and decisions','GitHub issue','One checkpoint records the outcome, decisions, next action and any blocker.'],
['Code and checks','Git and pull requests','An isolated branch carries the change. The PR identifies its revision and checks.'],
['Live result','Release receipt','The deployed revision and an observed user journey show what reached the household.']];
$('contextCards').innerHTML=records.map(([title,place,body])=>'<article class="panel"><div class="eyebrow">'+esc(place)+'</div><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></article>').join('');
const extra=[
['Which model does the agent use?','Souvik chooses the harness and the model independently. The November 30 Hermes decision set GPT-6.2 Astra High for new chats and GPT-6.2 Sol High for four recurring jobs. Codex also had Astra High configured. Old conversations may retain earlier choices. Souvik compares actual tasks, elapsed time, quality and tool use before generalizing.'],
['Which model does the app use?','The LLM / AI Server serves local models to applications. Health uses the primary alias for photo analysis. Papers uses a separate scan reader. A change to a coding conversation’s model leaves the application’s model selection under its own configuration.'],
['Where does Muse fit?','Muse works through the Research Workspace, reads shared memory and can propose a correction. For an assigned coding task it submits a PR under its own identity. A trusted reviewer checks the exact commit.'],
['How does recurring work reach Souvik?','Hermes jobs save routine reports locally. Operations collects them for the 8 AM Pacific summary, with an evening edition when the owner has something to do. The Dashboard holds detail. Infrastructure alerts and selected time-sensitive reports have dedicated routes.'],
['Who can release or approve a change?','One repository per PR. Required checks pass before merge. Shipping uses the product’s release script when requested. Access control, financial logic, deletion, outbound messaging and destructive infrastructure changes need explicit owner approval. Executing a consequential live action has a separate authorization boundary.']];
$('systemDetails').innerHTML=extra.map(([a,b])=>'<details><summary>'+esc(a)+'</summary><div class="body">'+esc(b)+'</div></details>').join('');
const groups=['All areas',...new Set(data.skills.map(s=>s.group))];groups.forEach(g=>$('group').add(new Option(g,g)));
function skills(){const q=$('query').value.trim().toLowerCase();const g=$('group').value;
const found=data.skills.filter(s=>(g===groups[0]||s.group===g)&&[s.name,s.title,s.when,s.how,s.result].join(' ').toLowerCase().includes(q));
$('skillCount').textContent=found.length+' of '+data.skills.length+' skills';$('skillList').innerHTML=found.map(s=>'<details id="skill-'+esc(s.id)+'"><summary>'+esc(s.title)+'<span class="sid"><code>'+esc(s.name)+'</code> · '+esc(s.group)+'</span></summary><div class="body"><p><b>Use when</b> · '+esc(s.when)+'</p><p><b>Method</b> · '+esc(s.how)+'</p><p><b>Result</b> · '+esc(s.result)+'</p></div></details>').join('');
if(!found.length){const b=document.createElement('button');b.textContent='Clear filters';b.onclick=()=>{$('query').value='';$('group').selectedIndex=0;skills();$('query').focus();};$('skillList').append(b);}}
$('query').oninput=skills;$('group').onchange=skills;skills();
function apps(group){selectButtons('appFilters',['All apps','Household','Media','Learning'],group,apps);$('appList').innerHTML=data.apps.filter(a=>group==='All apps'||a.group===group).map(a=>'<article class="appgroup"><div class="eyebrow">'+esc(a.group)+'</div><h3>'+esc(a.name)+'</h3><p>'+esc(a.summary)+'</p><details><summary>Agent context</summary><div class="body">'+esc(a.contract)+'</div></details></article>').join('');}
apps('All apps');
let currentRoute='';
function journey(name,i=0){if(currentRoute!==name)$('steps').replaceChildren();currentRoute=name;selectButtons('routes',Object.keys(data.routes),name,s=>journey(s));const steps=data.routes[name],s=steps[i];const labels=steps.map((t,j)=>(j+1)+'. '+t[0]);selectButtons('steps',labels,labels[i],v=>journey(name,labels.indexOf(v)));$('stepDetail').innerHTML='<div class="eyebrow">Step '+(i+1)+' of '+steps.length+'</div><h2>'+esc(s[1])+'</h2><p>'+esc(s[2])+'</p><p class="fact"><b>Evidence</b> · '+esc(s[3])+'</p><a href="#skills/'+esc(s[4])+'">Explore souvik-'+esc(s[4])+'</a>';$('routeFoot').innerHTML=name==='Health release'?'<span class="quiet">Source: Health PR #814 and its recorded deployment check, November 30, 2026 PST.</span>':'<span class="quiet">Illustrative walkthrough based on the estate procedures.</span>';}
journey('Health release');
const pages=['system','skills','apps','journeys','kit'];
function navigate(scroll){const [page,detail]=location.hash.slice(1).split('/');if(page==='main'){return;}const active=pages.includes(page)?page:'system';pages.forEach(id=>{$(id).hidden=id!==active;});document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});if(scroll)window.scrollTo(0,0);if(active==='skills'&&data.skills.some(s=>s.id===detail)){$('query').value='';$('group').selectedIndex=0;skills();const elem=$('skill-'+detail);elem.open=true;elem.scrollIntoView({block:'start'});elem.querySelector('summary').focus({preventScroll:true});}}
window.addEventListener('hashchange',()=>navigate(true));navigate(false);
