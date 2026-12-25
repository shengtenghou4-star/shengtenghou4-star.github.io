window.matrix=['000011001111110001', '100100100111101000', '010100000100111111', '101101010001110010', '001110001011001110', '011010110001101001', '110000100011010111', '001000111110011010', '100111101000011001', '111110010110000001', '101011100100100110', '010101111010100100', '110001011101001100'];
const projects=[["cape-flight","cape-flight","games","Cape Flight","云岬飞行","Fly through five rings and land on a coastal runway.","穿越海湾的五个光环，在海岸跑道平稳降落。","cape-flight"],["cloudtop","cloudtop","games","Cloudtop","云顶中心","Rezone city blocks and explore a tower floor by floor.","改建街区、逐层查看主塔，观察城市夜景与用电。","cloudtop"],["pillar-calendar","pillar-calendar","tools","Four Pillars","八字明盘","Explore the Chinese calendar and solar time.","用节气和真太阳时对照农历日期、四柱与大运。","pillar-calendar"],["tour-1000","tour-1000","research","Tour 1000","千城路线实验室","Improve and verify a tour through 1,000 cities.","从最近邻路线开始，一步步缩短并验证千城闭环。","tour-1000"],["openre-lab","openre-lab","research","OpenRe Lab","再保险实验室","Compare three reinsurance scenarios on simulated losses.","在同一组模拟损失上比较成数分保、单次超赔和累计止损。","openre-lab"],["orbit-atlas","orbit-atlas","games","Orbit Atlas","宇宙漫游仪","Fly from the Solar System to distant galaxies, save viewpoints and share coordinates.","把镜头从太阳系拉到星系尺度，再用一串坐标回到同一视角。","orbit-atlas"],["lock-cube","lock-cube","games","Lock Cube","互锁方块","Rotate four interlocking puzzles, step through their solutions and print your own pieces.","先看不出缝隙，再看每一步怎么拆。","lock-cube"],["bounty-radar","bounty-radar","tools","Bounty Radar","悬赏机会雷达","Search public GitHub issues and compare eligible tasks by estimated net earnings per hour.","先估投入回报，再决定哪张公开任务单值得接。","bounty-radar"],["sprint-100","sprint-100","games","100M Sprint","百米征途","Run a 100 m race with alternating taps and build a career across six stages.","从社区跑道开始，靠交替落脚和起跑节奏走过六站生涯。","sprint-100"],["thump-lab","thump-lab","research","Thump Lab","敲瓜实验室","Compare melon tap recordings and log measured Brix after cutting. No sweetness prediction.","把同一批瓜的敲击声和切开后的实测糖度放在同一张表里。","thump-lab"],["econ-sim","econ-sim","research","EconSim","宏观政策实验室","Compare 36 fiscal, monetary and trade scenarios over 24 quarters in a synthetic economy.","从同一个经济起点出发，对照 36 种政策组合未来 24 个季度的模型轨迹。","econ-sim"],["loop","opencode-loop-watch","tools","Loop Watch","Loop Watch","Recover a stuck OpenCode session with its edits and last failing test still in view.","OpenCode 卡住时，带着现有改动和最近的失败测试继续任务。","opencode-loop-watch"],["math","zarankiewicz-exact-verification","research","Zarankiewicz Explorer","矩阵实验室","Flip a bit, check seven matrices and see why one fixed core stops at 127.","翻转一个格子，验证七个矩阵，复算指定核心为何最多扩展到 127。","zarankiewicz-explorer"],["world","matter-workshop","games","Matter Workshop","万物工坊","Drop water into a pixel world. Explore heat, electricity and 86 materials.","在像素世界里放一场雨，试试热、电和 86 种材料的相互作用。","matter-workshop"],["diff","agent-context-diff","tools","Agent Context Diff","Agent Context Diff","Compare Codex startup instructions across worktrees. Find a missing AGENTS.md rule.","对比不同工作树中 Codex 启动时能读到的规则，找出遗漏的指令。","agent-context-diff"],["people","three-households","games","Three Households","众生引擎","Follow 12 people for 90 days. Replay their decisions and compare household budgets.","追踪三个家庭、十二个人的 90 天。重放决定，对比每家的收支。","three-households"],["sky","xingjian","games","Xingjian","星笺","Explore traditional Chinese sky charts and make a lunar postcard.","探索七政四余传统星图，把月相做成一张能分享的星笺。","xingjian"],["metro","metro-islands","games","Metro Islands","经纬地铁","Plan a metro line and open it to riders in one of 16 fictional cities. In Chinese.","在 16 座虚拟城市中选一座，规划线路，调度列车，开通地铁。","metro-islands"],["pantry","pantry-spin","games","Pantry Spin","厨房组合机","Pick ingredients you have, spin for a meal and follow the cooking steps.","勾出手头的食材，转出一顿饭，再跟着步骤下厨。","pantry-spin"],["proof","AgentProof","tools","AgentProof","AgentProof","Inspect evidence for a coding agent’s work against the task it was given.","对照任务要求，检查编程智能体提交的完成证据。","agentproof"],["moti","moti","games","Moti","母题","Practice Python by building a small exchange in your browser. In Chinese.","从零搭一座小型交易所，在浏览器里运行 Python 练习。","moti"],["sport","football-market-behavior","research","Football Market Behavior","足球市场行为","Explore a historical study of repricing across 18,072 football matches.","查看一项基于 18,072 场足球比赛的历史研究，了解市场重新定价。","football-market-behavior"],["claims","ClaimForge","research","ClaimForge","ClaimForge","Examine a fraud triage benchmark and test how evaluation timing affects the results.","复查欺诈风险筛查基准，了解评估时间如何影响结果。","claimforge"],["cup","football-republic","games","Football Republic","足球共和国","Run a 12-club football association, handle disputes and get through six qualifiers.","管理 12 家俱乐部，处理争议，带队踢过六场预选赛。","football-republic"],["practice-odds-table","odds-table","practice","Odds Table","概率牌室","Toss a coin a thousand times in batches. Compare your estimate with the observed frequency.","先给出概率，再跑一千次随机试验，看看实验频率和理论值差多少。","odds-table"],["practice-loop-climb","loop-climb","practice","Loop Climb","算法求生","Finish a Python function and test it on three lists. No interpreter installation required.","直接补完函数，拿三组输入检查结果。","loop-climb"],["practice-query-counter","query-counter","practice","Query Counter","SQL 闯关","Five orders. How many were paid? Write a SELECT query, preview the rows and check three datasets in your browser.","看着订单表写 SELECT，先预览结果，再用三组数据验算。","query-counter"],["practice-matrix-replay","matrix-replay","practice","Matrix Replay","ML 上岗赛季","Edit a confusion matrix after answering. Watch precision, recall and F1 change together.","从混淆矩阵算出指标，答完直接改动四格数据，看 Precision、Recall 和 F1 怎么一起变。","matrix-replay"],["practice-star-rehearsal","star-rehearsal","practice","STAR Rehearsal","行为面试排练室","Rehearse one interview story against a 90-second clock. Review your own answer with a STAR checklist.","开一个 90 秒计时，按情境、任务、行动和结果整理回答，再对照虚构示例自评。","star-rehearsal"],["practice-offer-line","offer-line","practice","Offer Line","Offer Line","Hear or hearing? Complete a sentence from an interview email and check the grammar immediately.","把最容易错的动词搭配做成填空，选完就看到完整句子和用法。","offer-line"],["practice-role-circuit","role-circuit","practice","Role Circuit","打通 · 求职轮训","Choose a role and run a five-question screen across coding, data, math and interview English.","选数据分析、机器学习或量化方向，拿五道跨科题测一轮，再进入按岗位组织的长课。","role-circuit"],["practice-reply-gym","reply-gym","practice","Reply Gym","魅力拳馆","They have five minutes before their train. Which reply respects their time? Try a conversation before reading the explanation.","从三句英文回复里选一句，看看哪种说法给对方留出了选择的余地。","reply-gym"],["practice-margin-desk","margin-desk","practice","Margin Desk","研究员十日训练","Estimate gross margin, then vary cost and revenue to see the impact. A browser lab built on simulated figures.","先算一笔毛利率，再改变成本和销售额做敏感性分析。","margin-desk"],["practice-pitch-hold","pitch-hold","practice","Pitch Hold","唱准训练器","Hold a note within 25 cents for two seconds. See your pitch live with no recording or upload.","选择舒适的目标音，看实时音分偏差。","pitch-hold"]];
const gh='https://github.com/shengtenghou4-star/',hf='https://huggingface.co/spaces/shengtenghou4/';
const el=id=>document.getElementById(id),url=new URL(location.href);
let zh=url.searchParams.has('lang')?url.searchParams.get('lang')==='zh':navigator.language.startsWith('zh');
const t=(en,cn)=>zh?cn:en;
const livePages={"thump-lab":"https://shengtenghou4-star.github.io/thump-lab/","econ-sim":"https://shengtenghou4-star.github.io/econ-sim/","cloudtop":"https://shengtenghou4-star.github.io/cloudtop/","pillar-calendar":"https://shengtenghou4-star.github.io/pillar-calendar/","tour-1000":"https://shengtenghou4-star.github.io/tour-1000/","openre-lab":"https://shengtenghou4-star.github.io/openre-lab/"};
const chosen=['claims','math','proof','world','diff','orbit-atlas']
const order=[...chosen.map(k=>projects.find(p=>p[0]===k)),...projects.filter(p=>!chosen.includes(p[0]))]
const tags={claims:'fraud claims insurance 风险 保险 理赔',proof:'AI agent verification 智能体 验证',math:'K3,3 Zarankiewicz 116 127 组合 数学 极值',sky:'astrology 占星',diff:'AI Codex git',loop:'AI agent',moti:'python coding 代码', 'practice-matrix-replay':'machine learning confusion matrix 机器学习','orbit-atlas':'galaxy space 宇宙 天文','econ-sim':'macro economics GDP 经济','practice-pitch-hold':'music voice 音准'}
const repo='https://github.com/shengtenghou4-star/',paper='https://arxiv.org/abs/2608.08549',mathRepo=repo+'zarankiewicz-exact-verification'
const icons={
 copy:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/></svg>'
}
const text=(id,v)=>el(id).textContent=v
const link=(u,s)=>`<a href="${u}" target="_blank" rel="noopener">${s} ↗</a>`
const category=()=>({all:t('All','全部'),tools:t('Developer tools','开发工具'),research:t('Research','研究'),games:t('Games & daily life','游戏与生活'),practice:t('Practice','技能练习')})
const byHash=()=>projects.find(p=>p[1]===location.hash.slice(1))
let tab='all',notice
function speak(msg){
 clearTimeout(notice);text('message',msg);notice=setTimeout(()=>text('message',''),2300)
}
function paintCard(p,compact){
 const [key,slug,kind,en,cn,explain,brief,dest]=p
 const action=key==='loop'||key==='diff'?t('Replay','看演示'):key==='sport'?t('Study','读摘要'):key==='claims'?t('Benchmark','看基准'):t('Launch','在线体验')
 const name=t(en,cn),share=t('Copy project link','复制项目链接')+' · '+name
 const html=document.createElement('article')
 if(compact)html.id=slug
 html.classList.toggle('chosen',compact&&location.hash==='#'+slug)
 const hint=zh&&cn!==en?' · '+en:''
 html.innerHTML=`<canvas width="200" height="80" aria-hidden="true"></canvas>
 <div class="info"><div class="tag">${category()[kind]}${hint}</div><h3>${name}</h3><p>${t(explain,brief)}</p>
 <div class="links">${link(livePages[slug]||hf+dest,action)} ${link(gh+slug,t('Source','源码'))} ${key==='math'?link(paper,t('Paper','论文')):''}
 <button type="button" aria-label="${share}" class="share" title="${share}">${icons.copy}</button></div></div>`
 tile(html.querySelector('canvas'),key,projects.indexOf(p))
 html.querySelector('.share').onclick=async()=>{
  const u=new URL(location.pathname,location.origin);u.searchParams.set('lang',t('en','zh'));u.hash=slug
  try{await navigator.clipboard.writeText(u.href);speak(t('Link copied','项目链接已复制'))}catch{prompt(share,u.href)}
 }
 return html
}
function research(){
 const rows=[
 [t('Preprint','预印本'),t('Seven exact Zarankiewicz numbers from one 13 × 18 core','一个 13 × 18 核心，七个精确 Zarankiewicz 数'),t('The paper gives seven exact values for matrices that avoid an all-ones 3 × 3 submatrix. The repository includes the matrices and verification code.','论文给出七个极值，研究的是不含全 1 的 3 × 3 子矩阵的矩阵。仓库附有构造和验证代码。'),link(paper,'arXiv')+link(mathRepo,t('Code','源码'))],
 [t('Reproduction','可复算实验'),t('What changes if we keep the 116 ones fixed?','保留这 116 个 1，还能加多少？'),t('Extending this specific core to 14 × 19 gives at most 127 ones. Try adding a row and a column and inspect where conflicts arise.','固定这一特定核心，扩到 14 × 19 时最多可放 127 个 1。可以自己加一行、一列，查看冲突。'),link(hf+'zarankiewicz-explorer',t('Run the check','复算'))+link('stories/matrix'+t('','-zh')+'.html',t('Walkthrough','实验手记'))],
 [t('Discussion','合作讨论'),t('Could another core reach 128?','换一个核心，能到 128 吗？'),t('Oleg Fedorenko and I are discussing whether a different 13 × 18 core with 116 ones could occur in a 14 × 19 matrix with 128 ones.','我正与 Oleg Fedorenko 讨论，是否存在另一种含 116 个 1 的 13 × 18 核心，能嵌入含 128 个 1 的 14 × 19 矩阵。'),link(mathRepo+'/issues/1',t('Read the thread','查看讨论'))]
 ]
 el('notebook').innerHTML=rows.map(([status,title,desc,links])=>`<div class="note"><span class="tag">${status}</span><div><h3>${title}</h3><p>${desc}</p></div><div class="refs">${links}</div></div>`).join('')
}
function filter(){
 const terms=el('query').value.trim().toLowerCase().split(/\s+/).filter(Boolean)
 const matches=projects.filter(p=>{
  if(tab!=='all'&&p[2]!==tab)return false
  const haystack=[...p,tags[p[0]]||''].join(' ').toLowerCase().replace(/[-_]/g,' ')
  return terms.every(q=>haystack.includes(q.replace(/[-_]/g,' ')))
 })
 const fold=tab==='all'&&!terms.length
 const shown=matches.filter(p=>!fold||p[2]!=='practice'),extra=matches.filter(p=>!shown.includes(p))
 el('grid').replaceChildren(...shown.map(p=>paintCard(p,true)))
 el('training').hidden=!extra.length
 el('trainers').replaceChildren(...extra.map(p=>paintCard(p,true)))
 text('expand',t('Practice apps','技能练习')+'  ·  '+extra.length)
 text('count',!matches.length?t('No matches. Try a different keyword or category.','没有匹配的项目，试试其他关键词或分类。'):fold?t(shown.length+' projects and '+extra.length+' practice apps below',shown.length+' 个项目，另有 '+extra.length+' 款练习可在下方展开'):t(matches.length+(matches.length===1?' result':' results'),matches.length+' 个匹配项目'))
 el('clear').hidden=fold
 for(const button of el('tabs').children)button.setAttribute('aria-pressed',button.dataset.group===tab)
}
function tabs(){
 el('tabs').innerHTML=Object.entries(category()).map(([key,label])=>`<button type="button" data-group="${key}">${label}<small>${key==='all'?projects.length:projects.filter(p=>p[2]===key).length}</small></button>`).join('')
}
function changeFilter(value){
 tab=value
 const u=new URL(location.href);u.hash=value==='research'?'research-projects':value
 if(el('query').value.trim())u.searchParams.set('q',el('query').value.trim());else u.searchParams.delete('q')
 history.replaceState(null,'',u)
 filter()
}
el('query').oninput=()=>changeFilter(tab)
el('query').onkeydown=e=>{if(e.key==='Escape'){el('query').value='';changeFilter(tab)}}
el('clear').onclick=()=>{el('query').value='';changeFilter('all');el('query').focus()}
el('tabs').onclick=e=>{const b=e.target.closest('button');if(b)changeFilter(b.dataset.group)}
function translate(){
 document.documentElement.lang=t('en','zh-CN')
 document.title='Shengteng Hou · '+t('AI development & independent research','AI 开发与独立研究')
 const labels={skip:['Skip to work','跳到作品'],lang:['中文','EN'],workLink:['Selected work','精选'],resLink:['Research','研究'],allLink:['Projects','项目'],aboutLink:['About','关于我'],
 kicker:['AI developer & independent researcher','AI 开发者 · 独立研究者'],sub:['I build open-source tools for AI agents and turn math problems into experiments you can run in a browser.','我为 AI 智能体开发开源工具，也把数学问题做成你能在浏览器里亲手验证的实验。'],
 try:['Explore my work ↓','看精选作品 ↓'],browse:['All 34 projects ↓','全部 34 个项目 ↓'],selection:['Selected work','精选作品'],researchTitle:['Research','研究与复现'],heading:['Project library','项目目录'],clear:['Clear filters','清除筛选'],who:['About me','关于我'],
 bio:['I work at the intersection of software development and experimental mathematics. I like questions I can test, from whether an agent finished a task to how many ones fit in a matrix.','我做软件开发和实验数学研究。我喜欢能动手检验的问题，比如智能体是否真的完成了任务，或一个矩阵里最多能放多少个 1。'],
 invite:['I welcome collaborations on agent evaluation, reproducible research and open-source tools. Email me with a problem or a link to your work.','欢迎一起做智能体评估、研究复现和开源工具。来信可以直接写下你在研究的问题，或附上项目链接。'],top:['Back to top ↑','回到顶部 ↑'],stories:['Project stories ↗','项目手记 ↗']}
 for(const [id,pair]of Object.entries(labels))text(id,t(...pair))
 el('lang').lang=t('zh','en');el('stories').href='stories/loop'+t('','-zh')+'.html'
 el('query').placeholder=t('Search by name or topic','搜索名称或主题');el('query').setAttribute('aria-label',el('query').placeholder)
 el('picks').replaceChildren(...order.slice(0,6).map(p=>paintCard(p,false)))
 research();tabs()
}
function route(){
 const id=location.hash.slice(1),item=byHash()
 tab=id==='research-projects'?'research':['tools','games','practice'].includes(id)?id:'all'
 el('query').value=(id===tab||id==='research-projects')?(new URL(location.href).searchParams.get('q')||'').slice(0,120):''
 if(item)el('training').open=item[2]==='practice'
 filter()
 const target=item?el(item[1]):['tools','games','practice','all','catalog','demos','research-projects'].includes(id)?el('all'):['featured','research','about','home'].includes(id)?el(id):null
 if(target)requestAnimationFrame(()=>target===el('home')?window.scrollTo(0,0):target.scrollIntoView({block:item?'center':'start'}))
}
el('lang').onclick=()=>{
 zh=!zh
 const u=new URL(location.href);u.searchParams.set('lang',t('en','zh'));history.replaceState(null,'',u)
 translate();filter()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return
 e.preventDefault()
 const u=new URL(location.href);u.hash=a.hash;u.searchParams.delete('q')
 history.pushState(null,'',u);route()
})
window.addEventListener('hashchange',route)
translate();route()
