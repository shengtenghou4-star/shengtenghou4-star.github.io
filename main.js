window.matrix=['000011001111110001', '100100100111101000', '010100000100111111', '101101010001110010', '001110001011001110', '011010110001101001', '110000100011010111', '001000111110011010', '100111101000011001', '111110010110000001', '101011100100100110', '010101111010100100', '110001011101001100'];
const projects=[
['loop','opencode-loop-watch','tools','Loop Watch','Loop Watch','Recover a stuck OpenCode session with its edits and last failing test still in view.','OpenCode 卡住时，带着现有改动和最近的失败测试继续任务。','demo/tui-recovery.gif'],
['math','zarankiewicz-exact-verification','research','Zarankiewicz Explorer','矩阵实验室','Flip a bit, check seven matrices and see why one fixed core stops at 127.','翻转一个格子，验证七个矩阵，复算指定核心为何最多扩展到 127。','zarankiewicz-explorer'],
['world','matter-workshop','games','Matter Workshop','万物工坊','Drop water into a pixel world. Explore heat, electricity and 86 materials.','在像素世界里放一场雨，试试热、电和 86 种材料的相互作用。','matter-workshop'],
['diff','agent-context-diff','tools','Agent Context Diff','Agent Context Diff','Compare Codex startup instructions across worktrees. Find a missing AGENTS.md rule.','对比不同工作树中 Codex 启动时能读到的规则，找出遗漏的指令。','examples/worktree/worktree.gif'],
['people','three-households','games','Three Households','众生引擎','Follow 12 people for 90 days. Replay their decisions and compare household budgets.','追踪三个家庭、十二个人的 90 天。重放决定，对比每家的收支。','three-households'],
['sky','xingjian','games','Xingjian','星笺','Explore traditional Chinese sky charts and make a lunar postcard.','探索七政四余传统星图，把月相做成一张能分享的星笺。','xingjian'],
['metro','metro-islands','games','Metro Islands','经纬地铁','Plan a metro line and open it to riders in one of 16 fictional cities. In Chinese.','在 16 座虚拟城市中选一座，规划线路，调度列车，开通地铁。','metro-islands'],
['pantry','pantry-spin','games','Pantry Spin','厨房组合机','Pick ingredients you have, spin for a meal and follow the cooking steps.','勾出手头的食材，转出一顿饭，再跟着步骤下厨。','pantry-spin'],
['proof','AgentProof','tools','AgentProof','AgentProof','Inspect evidence for a coding agent’s work against the task it was given.','对照任务要求，检查编程智能体提交的完成证据。',''],
['moti','moti','games','Moti','母题','Practice Python by building a small exchange in your browser. In Chinese.','从零搭一座小型交易所，在浏览器里运行 Python 练习。','moti'],
['sport','football-market-behavior','research','Football Market Behavior','足球市场行为','Explore a historical study of repricing across 18,072 football matches.','查看一项基于 18,072 场足球比赛的历史研究，了解市场重新定价。',''],
['claims','ClaimForge','research','ClaimForge','ClaimForge','Examine a fraud triage benchmark and test how evaluation timing affects the results.','复查欺诈风险筛查基准，了解评估时间如何影响结果。','']
];
const gh='https://github.com/shengtenghou4-star/',hf='https://huggingface.co/spaces/shengtenghou4/';
const el=id=>document.getElementById(id),url=new URL(location.href);
let zh=url.searchParams.has('lang')?url.searchParams.get('lang')==='zh':navigator.language.startsWith('zh');
const t=(en,cn)=>zh?cn:en;
const demo=p=>p[7]&&!p[7].includes('/');
function render(scroll){
 const cat={all:t('All','全部'),demos:t('Live demos','在线体验'),tools:t('Developer tools','开发工具'),games:t('Games & daily life','游戏与生活'),research:t('Research','研究')};
 const hash=location.hash.slice(1),item=projects.find(p=>p[1]===hash),tab=Object.hasOwn(cat,hash)?hash:'all';
 document.documentElement.lang=zh?'zh-CN':'en';
 document.title=(item?item[zh?4:3]:tab==='all'?t('Project Atlas','项目目录'):cat[tab])+' · Shengteng Hou';
 el('stories').textContent=t('Stories','实录');el('stories').href=t('stories/loop.html','stories/loop-zh.html');el('lang').textContent=t('中文','EN');el('allLink').textContent=t('Projects','项目');el('resLink').textContent=cat.research;
 el('kicker').textContent=t('INDEPENDENT SOFTWARE & RESEARCH','独立开发与计算研究');
 el('title').innerHTML=t('Tools, games<br>& experiments','开发工具、游戏<br>与计算实验')+'<span>.</span>';
 el('sub').textContent=t('Explore 12 projects by Shengteng Hou. Try seven of them right in your browser.','12 个独立项目，7 款可以直接在线体验。');
 el('try').textContent=t('Try 7 live demos','体验 7 款应用')+'  ↓';el('browse').textContent=t('All projects','全部项目')+' ↓';
 el('heading').textContent=tab==='demos'?t('Play in your browser','浏览器体验合集'):t('Project library','项目目录');
 const list=k=>projects.filter(p=>k==='all'||p[2]===k||k==='demos'&&demo(p));
 el('tabs').innerHTML=Object.keys(cat).map(k=>'<a href="#'+k+'" aria-current="'+(tab===k)+'">'+cat[k]+'<small>'+list(k).length+'</small></a>').join('');
 el('grid').replaceChildren();
 for(const p of list(tab)){
 const [key,slug,type,en,cn,info,brief,target]=p,repo=gh+slug,link=(u,s)=>'<a target="_blank" rel="noopener" href="'+u+'">'+s+' ↗</a>';
 let a=document.createElement('article');a.id=slug;a.classList.toggle('chosen',item===p);
 let actions=(demo(p)?link(hf+target,t('Launch','立即体验')):target?link(repo+'/blob/main/'+target,t('Watch demo','查看演示')):'')+link(repo,t('Source','源码'));
 if(key==='math')actions+=link('https://arxiv.org/abs/2608.08549',t('Paper','论文'));
 const share=t('Copy project link','复制项目链接');
 a.innerHTML='<canvas aria-hidden="true" width="200" height="80"></canvas><div class="info"><div class="tag">'+cat[type].toUpperCase()+'</div><h3>'+t(en,cn)+'</h3><p>'+t(info,brief)+'</p><div class="links">'+actions+'<button class="share" title="'+share+'" aria-label="'+share+' · '+t(en,cn)+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/></svg></button></div></div>';
 el('grid').append(a);tile(a.querySelector('canvas'),key,projects.indexOf(p));
 const b=a.querySelector('button'),icon=b.innerHTML;
 b.onclick=async()=>{let u=location.origin+location.pathname+'?lang='+t('en','zh')+'#'+slug;
 try{await navigator.clipboard.writeText(u);b.textContent=t('Copied','已复制');setTimeout(()=>b.innerHTML=icon,1500)}catch{prompt(share,u)}};
 }
 if(scroll&&hash)(item?el(item[1]):el('catalog')).scrollIntoView({block:item?'center':'start'});
 else if(scroll)scrollTo(0,0)
}
el('lang').onclick=()=>{zh=!zh;let u=new URL(location.href);u.searchParams.set('lang',zh?'zh':'en');history.replaceState(null,'',u);render(false)};
addEventListener('hashchange',()=>render(true));document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash&&a.origin===location.origin){e.preventDefault();render(true)}});
render(true);
