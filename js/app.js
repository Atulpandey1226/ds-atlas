{
const M=[
 ['math','Maths foundations','Vectors, matrices, calculus and optimisation: the language every model is written in.'],
 ['prob','Probability','Randomness, distributions and information: how to reason about uncertainty.'],
 ['stats','Statistics','Summaries, estimation and hypothesis tests: turning data into claims you can defend.'],
 ['data','Data preparation','Exploring, cleaning, scaling, encoding and splitting: where most real projects spend their time.'],
 ['ml','Supervised learning','Regression and classification models, and how to measure them honestly.'],
 ['unsup','Unsupervised learning','Finding groups, structure and oddities in data that has no labels.'],
 ['ts','Time series','Data in time order: trend, seasonality, memory and forecasting.'],
 ['dl','Deep learning','From one neuron to transformers: networks that learn their own features.'],
 ['ai','Modern AI','Language models, retrieval, reinforcement learning, generative models and search.']
];
const READ=[
 ['x_i','“x sub i”: the i-th value in a list. If x = 4, 7, 9 then \\(x_1=4\\), \\(x_2=7\\), \\(x_3=9\\).'],
 ['\\sum_{i=1}^{n}x_i','“Add them all up”: \\(x_1+x_2+\\dots+x_n\\). It is just a loop with a running total. The small text below says where to start, the text above where to stop.'],
 ['\\prod_{i}x_i','“Multiply them all”: the same loop, but multiplying instead of adding.'],
 ['\\bar x','“x bar”: the average of the x values.'],
 ['\\hat y','“y hat”: a guess made by a model or from a sample. Plain y is the true value.'],
 ['\\Delta x','“Delta x”: a change in x.'],
 ['f(x)','A machine called f: put x in, get a number out.'],
 ['\\frac{dL}{dw}','Derivative: if I nudge w up a tiny bit, how much does L change per unit of nudge? It is a slope.'],
 ['\\frac{\\partial L}{\\partial w}','Partial derivative: the same slope, when L depends on several things and only w is nudged while the rest stay frozen.'],
 ['\\nabla L','“Gradient”: the list of all those partial slopes, one per variable.'],
 ['\\log x,\\ \\ln x','The power you must raise a base to, to get x. ln uses base e ≈ 2.718. In data science “log” usually means ln. Its superpower: \\(\\ln(ab)=\\ln a+\\ln b\\).'],
 ['e^x,\\ \\exp(x)','The number 2.718… raised to the power x. Always positive. It undoes ln.'],
 ['|x|,\\ \\|v\\|','|x| is a number without its minus sign; ‖v‖ is the length of a vector.'],
 ['P(A\\mid B)','Probability of A, given that we already know B happened. Read the bar as “given”.'],
 ['E[X]','Expected value: the long-run average of X.'],
 ['\\arg\\min_w L(w)','“The w that makes L smallest” (not the smallest value itself, but where it happens).'],
 ['x\\in S','x is a member of the set S.'],
 ['\\propto,\\ \\approx,\\ \\Rightarrow','“is proportional to”, “is roughly”, “therefore”.'],
 ['w\\leftarrow w+1','Assignment, as in code: replace w by the value on the right.']
];
const $=s=>document.querySelector(s), main=$('#main'), nav=$('#nav');
let done={};try{done=JSON.parse(localStorage.getItem('dsatlas-done')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('dsatlas-done',JSON.stringify(done))}catch(e){}};
const byId=Object.fromEntries(T.map((t,i)=>[t.id,i]));
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
const plotly=load('https://cdn.plot.ly/plotly-2.35.2.min.js');
const katex=load('https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js').then(()=>load('https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js'));
// split "a \qquad b" into separate formulas so long rows wrap instead of being cut off
const pieces=x=>{const o=[];let d=0,cur='';for(let i=0;i<x.length;i++){const r=x.slice(i);if(/^\\(begin|left)(?![a-zA-Z])/.test(r))d++;else if(/^\\(end|right)(?![a-zA-Z])/.test(r))d--;else if(x[i]==='{'&&x[i-1]!=='\\')d++;else if(x[i]==='}'&&x[i-1]!=='\\')d--;if(!d&&r.startsWith('\\qquad')){o.push(cur);cur='';i+=5;continue}cur+=x[i]}o.push(cur);return o.filter(s=>s.trim())};
const math=el=>katex.then(()=>{
 el.querySelectorAll('[data-tex]').forEach(d=>{try{pieces(d.dataset.tex).forEach(s=>{const e=document.createElement('div');d.append(e);window.katex.render(s,e,{displayMode:true,throwOnError:false})})}catch(e){}});
 renderMathInElement(el,{delimiters:[{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}],throwOnError:false});
 // keep a full stop or comma on the same line as the formula before it
 el.querySelectorAll('.katex').forEach(k=>{const h=k.closest('.katex-display')?null:k.parentNode,n=h&&h.nextSibling;if(!n||n.nodeType!==3)return;const m=n.data.match(/^[.,;:!?)]+/),b=k.querySelectorAll('.base');if(!m||!b.length)return;n.data=n.data.slice(m[0].length);const s=document.createElement('span');s.className='pun';s.textContent=m[0];b[b.length-1].append(s)});
}).catch(()=>{});

function drawNav(filter=''){
 const f=filter.toLowerCase();
 nav.innerHTML=M.map(([k,name])=>{
  const ts=T.filter(t=>t.m===k&&(!f||(t.t+' '+t.why).toLowerCase().includes(f)));
  if(!ts.length)return'';
  return`<h3>${name}</h3>`+ts.map(t=>`<a href="#${t.id}" data-id="${t.id}" class="${done[t.id]?'done':''}${location.hash.slice(1)===t.id?' on':''}"><i></i>${t.t}</a>`).join('');
 }).join('')||'<p class="note">No topic matches.</p>';
 const n=Object.keys(done).filter(k=>byId[k]!==undefined).length;
 $('#prog').textContent=`${n} / ${T.length} learned`;
}
$('#q').oninput=e=>drawNav(e.target.value);
$('#menu').onclick=()=>document.body.classList.toggle('nav');
nav.onclick=e=>{if(e.target.closest('a'))document.body.classList.remove('nav')};

function purge(){P.stop();if(window.Plotly)main.querySelectorAll('.js-plotly-plot').forEach(d=>Plotly.purge(d))}

function home(){
 purge();
 main.innerHTML=`
 <section class="hero">
  <div>
   <h1>Data science, from maths to AI</h1>
   <p class="lead">${T.length} topics in ${M.length} modules, in the order to learn them. Every topic gives you the intuition, an everyday example, the calculation worked step by step, the formula, Python code and a chart you can play with.</p>
   <div class="stats"><div><b>${T.length}</b><span>topics</span></div><div><b>${T.filter(t=>t.viz).length}</b><span>live charts</span></div><div><b id="hd">0</b><span>learned by you</span></div></div>
   <button class="pri" id="go" type="button">Start with vectors</button>
  </div>
  <div><div class="plot" id="heroplot"></div><p class="note">Gradient descent on a 3D loss surface: the ball follows the slope downhill, which is how almost every model on this page learns. Drag to rotate.</p></div>
 </section>
 <h2>How each topic works</h2>
 <div class="how">
  <div><b>Intuition first</b>The idea in plain words, before any symbol.</div>
  <div><b>Live chart</b>Move the sliders and watch the maths react, in 2D or 3D.</div>
  <div><b>Worked steps</b>Real numbers carried through every step of the calculation.</div>
  <div><b>Formula and code</b>The notation you will meet in books, then the few lines of Python.</div>
 </div>
 <h2>The learning path</h2>
 <div class="path">${M.map(([k,name,d],i)=>{const ts=T.filter(t=>t.m===k),n=ts.filter(t=>done[t.id]).length;
  return`<div class="mod"><div class="n">${i+1}</div><div><h3>${name}</h3><p>${d}</p><div class="chips">${ts.map(t=>`<a href="#${t.id}" class="${done[t.id]?'done':''}">${t.t}</a>`).join('')}</div><div class="bar"><i style="width:${ts.length?n/ts.length*100:0}%"></i></div></div></div>`}).join('')}</div>`;
 $('#hd').textContent=Object.keys(done).filter(k=>byId[k]!==undefined).length;
 $('#go').onclick=()=>location.hash=T[0].id;
 plotly.then(()=>heroPlot($('#heroplot'))).catch(()=>{$('#heroplot').innerHTML='<p class="loading">The chart library could not load.</p>'});
 window.scrollTo(0,0);
}

function heroPlot(el){
 const f=(x,y)=>.6*(x*x+y*y)/4-1.6*Math.exp(-((x-1.2)**2+(y-.8)**2))-1.1*Math.exp(-((x+1.4)**2+(y+1)**2)/.8)+.25*Math.sin(2*x)*Math.cos(2*y);
 const g=(x,y)=>{const h=1e-4;return[(f(x+h,y)-f(x-h,y))/2/h,(f(x,y+h)-f(x,y-h))/2/h]};
 const xs=P.ls(-3,3,60),z=xs.map(y=>xs.map(x=>f(x,y)));
 let p=[2.7,-2.6],path=[p];
 for(let i=0;i<120;i++){const d=g(...p);p=[p[0]-.12*d[0],p[1]-.12*d[1]];path.push(p)}
 const tr=k=>{const q=path.slice(0,k+1);return[{type:'surface',x:xs,y:xs,z,colorscale:CS,showscale:false,opacity:.95,contours:{z:{show:true,usecolormap:true,project:{z:false}}}},
  {type:'scatter3d',mode:'lines',x:q.map(a=>a[0]),y:q.map(a=>a[1]),z:q.map(a=>f(...a)+.03),line:{color:C.teal,width:6}},
  {type:'scatter3d',mode:'markers',x:[q[k][0]],y:[q[k][1]],z:[f(...q[k])+.06],marker:{color:'#fff',size:7}}]};
 const lay={showlegend:false,scene:{camera:{eye:{x:1.5,y:-1.5,z:1.05}},xaxis:{title:'weight 1'},yaxis:{title:'weight 2'},zaxis:{title:'loss'}}};
 let k=0;P.plot(el,tr(0),lay);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){P.plot(el,tr(path.length-1),lay);return}
 P.every(()=>{k=(k+1)%(path.length+25);P.plot(el,tr(Math.min(k,path.length-1)),lay)},90);
}

function topic(id){
 purge();
 const i=byId[id],t=T[i],mod=M.find(m=>m[0]===t.m),pv=T[i-1],nx=T[i+1];
 const inMod=T.filter(x=>x.m===t.m);
 P.cur=t.id;
 main.innerHTML=`
 <div class="crumb">${mod[1]} · topic ${inMod.indexOf(t)+1} of ${inMod.length}</div>
 <h1>${t.t}</h1>
 <nav class="jump scroll">${[['s-intro','Introduction'],['s-why','Intuition'],['viz','Live chart'],['s-maths','Maths'],['s-loss','Loss function'],['s-steps','Step by step'],['s-exam','Exam example'],['s-code','Python']].map(([a,b])=>`<a href="#${t.id}" data-go="${a}">${b}</a>`).join('')}</nav>
 <h2 id="s-intro">Introduction</h2>
 <div class="lead">${t.intro||t.why}</div>
 <h2 id="s-why">Intuition</h2>
 <div class="prose">${t.why}</div>
 ${t.viz?`<div class="viz" id="viz"><p class="loading">Loading the chart…</p></div>${t.note?`<p class="note">${t.note}</p>`:''}`:''}
 ${t.ex?`<h2>Real-life example</h2><div class="ex">${t.ex}</div>`:''}
 <h2 id="s-maths">The maths behind it</h2>
 ${t.long?`<div class="big"><b>The big idea</b>${t.long.big}</div>`:''}
 <details class="more"><summary>New to maths notation? How to read these symbols</summary><div class="scroll"><table class="t sym"><tbody>${READ.map(([s,m])=>`<tr><td>\\(${s}\\)</td><td>${m}</td></tr>`).join('')}</tbody></table></div></details>
 ${t.vars?`<h3 class="sub">First, meet the symbols</h3><div class="scroll"><table class="t sym"><thead><tr><th>Symbol</th><th>Meaning</th></tr></thead><tbody>${t.vars.map(([s,m])=>`<tr><td>\\(${s}\\)</td><td>${m}</td></tr>`).join('')}</tbody></table></div>`:''}
 ${t.long?`<h3 class="sub">Now build it up slowly</h3><ol class="steps long">${t.long.steps.map(s=>`<li><h4>${s.h}</h4>${s.b}</li>`).join('')}</ol>`:''}
 ${t.f?`<h3 class="sub">Key formulas</h3>${t.f.map(x=>`<div class="f" data-tex="${P.esc(x)}"></div>`).join('')}`:''}
 ${t.maths?(t.long?`<details class="more"><summary>Short version for revision</summary><ol class="steps">${t.maths.map(s=>`<li>${s}</li>`).join('')}</ol></details>`:`<ol class="steps">${t.maths.map(s=>`<li>${s}</li>`).join('')}</ol>`):''}
 ${t.loss?`<h2 id="s-loss">Loss function</h2><div class="prose">${t.loss}</div>`:''}
 ${t.steps?`<h2 id="s-steps">How it works, step by step</h2><ol class="steps">${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`:''}
 ${t.exam?`<h2 id="s-exam">Exam-style worked example</h2><div class="exam"><div class="q"><b>Question</b>${t.exam.q}</div><b class="sol">Solution</b><ol class="steps">${t.exam.s.map(s=>`<li>${s}</li>`).join('')}</ol><div class="ans"><b>Answer</b>${t.exam.a}</div></div>`:''}
 ${t.code?`<h2 id="s-code">In Python</h2><div class="code"><button type="button" id="copy">Copy</button><pre><code>${P.esc(t.code.trim())}</code></pre></div>`:''}
 <div class="foot">
  ${pv?`<a href="#${pv.id}"><small>Previous</small>${pv.t}</a>`:'<span></span>'}
  <label class="chk"><input type="checkbox" id="dn" ${done[t.id]?'checked':''}> I have learned this</label>
  ${nx?`<a href="#${nx.id}" style="text-align:right"><small>Next</small>${nx.t}</a>`:'<span></span>'}
 </div>`;
 math(main);
 main.querySelectorAll('[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();const s=document.getElementById(a.dataset.go);if(s)s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
 const cp=$('#copy');if(cp)cp.onclick=()=>navigator.clipboard.writeText(t.code.trim()).then(()=>cp.textContent='Copied',()=>cp.textContent='Select and copy');
 $('#dn').onchange=e=>{e.target.checked?done[t.id]=1:delete done[t.id];save();drawNav($('#q').value)};
 if(t.viz)plotly.then(()=>{const v=$('#viz');if(!v||P.cur!==t.id)return;v.innerHTML='';try{t.viz(v,P)}catch(e){v.innerHTML='<p class="loading">This chart hit an error: '+P.esc(e.message)+'</p>';console.error(e)}math(v)}).catch(()=>{const v=$('#viz');if(v)v.innerHTML='<p class="loading">The chart library could not load. Check your connection and reload.</p>'});
 window.scrollTo(0,0);
}

function route(){
 const id=location.hash.slice(1);
 byId[id]!==undefined?topic(id):home();
 drawNav($('#q').value);
 const on=nav.querySelector('a.on');if(on)on.scrollIntoView({block:'nearest'});
}
addEventListener('hashchange',route);
route();
}
