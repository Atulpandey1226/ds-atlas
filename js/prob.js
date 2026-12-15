{
const comb=(n,k)=>Math.exp(P.gln(n+1)-P.gln(k+1)-P.gln(n-k+1));
T.push(
{id:'probability-basics',m:'prob',t:'Probability basics',
why:R`Probability is a number between 0 (impossible) and 1 (certain) that says how often something happens in the long run. When outcomes are equally likely, it is simply favourable outcomes divided by all outcomes. Three rules do most of the work: the complement (NOT), addition (OR) and multiplication (AND).`,
ex:R`<p>Roll two dice. There are \(6\times6=36\) equally likely pairs. A sum of 7 can happen 6 ways, so \(P(7)=6/36=1/6\). A sum of 12 needs (6,6), only one way: \(1/36\). That is why 7 is the most common roll in board games.</p>`,
steps:[R`List the sample space: all 36 pairs \((d_1,d_2)\).`,R`Count the event "sum is 7": (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 outcomes.`,R`\(P(\text{sum}=7)=6/36\approx0.167\).`,R`Complement: \(P(\text{not }7)=1-1/6=5/6\).`,R`Addition for events that cannot both happen: \(P(\text{sum 2 or 12})=1/36+1/36=1/18\).`,R`Multiplication for independent events: \(P(\text{six, then six again})=1/6\times1/6=1/36\).`],
f:[R`P(A)=\frac{|A|}{|\Omega|}\quad P(A^c)=1-P(A)\quad P(A\cup B)=P(A)+P(B)-P(A\cap B)\quad P(A\cap B)=P(A)P(B)\ \text{if independent}`],
code:R`import numpy as np
rolls = np.random.randint(1, 7, (100_000, 2)).sum(axis=1)
print((rolls == 7).mean())   # ~0.1667`,
note:'Bars: what your simulated rolls gave. Line: the exact probabilities. More rolls, closer match.',
viz(box,P){let seed=1;P.ctl(box,[{k:'n',l:'Number of rolls',min:10,max:5000,step:10,v:200},{btn:'Roll again',k:'re'}],(v,el,info,ev)=>{
 if(ev==='re')seed++;const r=P.rng(seed),cnt=Array(13).fill(0);for(let i=0;i<v.n;i++)cnt[1+Math.ceil(r()*6)+Math.ceil(r()*6)-1]++;
 const s=P.range(11).map(i=>i+2),ex=s.map(k=>(6-Math.abs(k-7))/36);
 P.plot(el,[P.B(s,s.map(k=>cnt[k]/v.n),'simulated','rgba(255,143,163,.7)'),P.L(s,ex,'exact',C.teal,{mode:'lines+markers'})],{xaxis:{dtick:1,title:'sum of two dice'},yaxis:{title:'probability'}});
 info.innerHTML=P.kv([['simulated P(7)',P.f(cnt[7]/v.n,3),1],['exact P(7)','0.167'],['simulated P(12)',P.f(cnt[12]/v.n,3)],['exact P(12)','0.028']]);
})}},

{id:'bayes-theorem',m:'prob',t:"Conditional probability and Bayes' theorem",
why:R`\(P(A\mid B)\) is the probability of A once you know B happened: you shrink your world to the cases where B is true. Bayes' theorem flips a conditional around, from \(P(\text{evidence}\mid\text{cause})\) to \(P(\text{cause}\mid\text{evidence})\). It is the maths of updating beliefs, and the base of spam filters and medical diagnosis.`,
ex:R`<p>A disease affects 1% of people. A test catches 90% of sick people and wrongly flags 5% of healthy people. You test positive. Are you probably sick?</p><p>No: only about <b>15%</b>. Among 10,000 people, 90 sick people test positive but so do 495 healthy ones. Rare diseases make most positives false.</p>`,
steps:[R`Imagine 10,000 people. 1% are sick: 100 sick, 9,900 healthy.`,R`Sick and positive (true positives): \(90\%\times100=90\).`,R`Healthy but positive (false positives): \(5\%\times9{,}900=495\).`,R`All positives: \(90+495=585\).`,R`\(P(\text{sick}\mid+)=90/585\approx0.154\).`,R`Same thing with Bayes: \(\frac{0.9\times0.01}{0.9\times0.01+0.05\times0.99}=\frac{0.009}{0.0585}=0.154\). A second independent positive test would raise it to about 77%.`],
f:[R`P(A\mid B)=\frac{P(A\cap B)}{P(B)}\qquad P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}`],
code:R`prior, sens, fpr = 0.01, 0.90, 0.05
p_pos = sens * prior + fpr * (1 - prior)
print(sens * prior / p_pos)   # 0.1538`,
note:'1,000 people. Rose: sick and positive. Yellow: healthy but positive. Dusk: sick but missed. Faint: healthy and negative. P(sick | positive) is rose ÷ (rose + yellow).',
viz(box,P){P.ctl(box,[{k:'pr',l:'Prevalence %',min:.5,max:50,step:.5,v:1},{k:'se',l:'Sensitivity %',min:50,max:100,v:90},{k:'sp',l:'Specificity %',min:50,max:100,step:.5,v:95}],(v,el,info)=>{
 const N=1000,sick=Math.round(N*v.pr/100),tp=Math.round(sick*v.se/100),fn=sick-tp,fp=Math.round((N-sick)*(1-v.sp/100)),cols=[];
 for(let i=0;i<N;i++)cols.push(i<tp?C.rose:i<sick?C.dusk:i<sick+fp?C.sun:'rgba(255,255,255,.13)');
 P.plot(el,[{type:'scatter',mode:'markers',x:P.range(N).map(i=>i%50),y:P.range(N).map(i=>-Math.floor(i/50)),marker:{color:cols,size:7},hoverinfo:'skip'}],{xaxis:{visible:false},yaxis:{visible:false},showlegend:false,margin:{l:4,r:4,t:4,b:4}});
 const a=v.se/100*v.pr/100,b=(1-v.sp/100)*(1-v.pr/100);
 info.innerHTML=P.kv([['P(sick | positive)',P.f(100*a/(a+b),1)+'%',1],['true positives',tp],['false positives',fp],['P(healthy | negative)',P.f(100*(v.sp/100*(1-v.pr/100))/((v.sp/100*(1-v.pr/100))+(1-v.se/100)*v.pr/100),2)+'%']]);
},{h:330})}},

{id:'random-variables',m:'prob',t:'Random variables, expectation and variance',
why:R`A random variable attaches a number to each random outcome: the face of a die, tomorrow's sales, a customer's spend. Its <b>expectation</b> is the probability-weighted average, the long-run mean. Its <b>variance</b> is the expected squared distance from that mean: how spread out, or how risky, it is.`,
ex:R`<p>A lottery ticket costs ₹10 and pays ₹100 with probability 0.05. The expected payout is \(100\times0.05=₹5\), so on average you lose ₹5 per ticket. Insurers and casinos price everything with expectations.</p>`,
steps:[R`Fair die: each face 1…6 has probability 1/6.`,R`\(E[X]=(1+2+3+4+5+6)/6=3.5\). You can never roll 3.5; it is the long-run average.`,R`\(E[X^2]=(1+4+9+16+25+36)/6=91/6\approx15.17\).`,R`\(\text{Var}(X)=E[X^2]-E[X]^2=15.17-12.25=2.92\). Standard deviation \(=\sqrt{2.92}\approx1.71\).`,R`Linearity: \(E[2X+1]=2(3.5)+1=8\) and \(\text{Var}(2X+1)=4\times2.92=11.67\). Adding a constant shifts the mean but not the spread.`],
f:[R`E[X]=\sum_x x\,P(X=x)\qquad \text{Var}(X)=E\big[(X-\mu)^2\big]=E[X^2]-E[X]^2`],
code:R`import numpy as np
x, p = np.arange(1, 7), np.full(6, 1/6)
mean = (x * p).sum()
var = ((x - mean)**2 * p).sum()
print(mean, var)   # 3.5 2.9167`,
note:'Load the die by putting extra weight on the six. The rose line is the mean, the shaded band is one standard deviation either side.',
viz(box,P){P.ctl(box,[{k:'w',l:'Weight on face 6',min:0,max:10,step:.5,v:1}],(v,el,info)=>{
 const x=[1,2,3,4,5,6],tw=5+v.w,p=x.map(k=>(k===6?v.w:1)/tw),m=P.sum(x.map((k,i)=>k*p[i])),va=P.sum(x.map((k,i)=>(k-m)**2*p[i])),s=Math.sqrt(va);
 P.plot(el,[P.B(x,p,'P(X = x)',C.dusk),P.L([m,m],[0,1],'mean',C.rose)],{xaxis:{dtick:1},yaxis:{range:[0,Math.max(...p)*1.25],title:'probability'},shapes:[{type:'rect',x0:m-s,x1:m+s,y0:0,y1:1,yref:'paper',fillcolor:'rgba(111,214,196,.15)',line:{width:0}}]});
 info.innerHTML=P.kv([['E[X]',P.f(m,3),1],['Var(X)',P.f(va,3)],['SD',P.f(s,3)]]);
})}},

{id:'binomial',m:'prob',t:'Bernoulli and binomial distributions',
why:R`A <b>Bernoulli</b> trial is one yes/no event with success probability \(p\): a click, a conversion, a made free throw. The <b>binomial</b> distribution counts successes in \(n\) independent trials. It models conversions out of visitors, defects out of a batch, correct answers out of a quiz.`,
ex:R`<p>A basketball player makes 70% of free throws. The chance of exactly 8 out of 10 is about 23%. The most likely count is 7, the mean.</p>`,
steps:[R`Each throw: success with \(p=0.7\), miss with \(0.3\).`,R`One particular order of 8 makes and 2 misses has probability \(0.7^8\times0.3^2=0.0576\times0.09=0.00519\).`,R`The number of orders is \(\binom{10}{8}=45\).`,R`So \(P(X=8)=45\times0.00519\approx0.233\).`,R`Mean \(np=7\), variance \(np(1-p)=2.1\), standard deviation \(\approx1.45\).`],
f:[R`P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}\qquad E[X]=np\qquad \text{Var}(X)=np(1-p)`],
code:R`from scipy.stats import binom
print(binom.pmf(8, 10, 0.7))   # 0.2335
print(binom.cdf(8, 10, 0.7))   # P(X <= 8) = 0.8507`,
viz(box,P){P.ctl(box,[{k:'n',l:'Trials n',min:1,max:60,v:10},{k:'p',l:'Success probability p',min:.01,max:.99,step:.01,v:.7},{k:'k',l:'Highlight k',min:0,max:60,v:8}],(v,el,info)=>{
 const k=P.range(v.n+1),pm=k.map(i=>comb(v.n,i)*v.p**i*(1-v.p)**(v.n-i)),kk=Math.min(v.k,v.n);
 P.plot(el,[P.B(k,pm,'P(X = k)',k.map(i=>i===kk?C.rose:i<kk?'rgba(143,122,168,.9)':'rgba(143,122,168,.4)'))],{showlegend:false,xaxis:{title:'successes k'},yaxis:{title:'probability'}});
 info.innerHTML=P.kv([['P(X = '+kk+')',P.f(pm[kk],4),1],['P(X ≤ '+kk+')',P.f(P.sum(pm.slice(0,kk+1)),4)],['mean np',P.f(v.n*v.p)],['SD',P.f(Math.sqrt(v.n*v.p*(1-v.p)))]]);
})}},

{id:'poisson',m:'prob',t:'Poisson distribution',
why:R`The Poisson distribution counts how many times an event happens in a fixed window of time or space, when events happen independently at a steady average rate \(\lambda\). Calls per minute, website errors per hour, typos per page. Its mean and variance are both \(\lambda\).`,
ex:R`<p>A call centre gets 4 calls a minute on average. The chance of exactly 6 calls in a given minute is about 10%, and the chance of a completely silent minute is under 2%. Staffing plans are built on these numbers.</p>`,
steps:[R`Rate \(\lambda=4\) calls per minute.`,R`\(P(X=6)=e^{-4}\,4^6/6!\).`,R`\(e^{-4}=0.0183\), \(4^6=4096\), \(6!=720\).`,R`\(0.0183\times4096/720\approx0.104\).`,R`\(P(X=0)=e^{-4}\approx0.018\).`,R`The binomial with large \(n\) and small \(p\) becomes Poisson with \(\lambda=np\): 1,000 visitors each buying with probability 0.004 behaves like Poisson(4).`],
f:[R`P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!}\qquad E[X]=\text{Var}(X)=\lambda`],
code:R`from scipy.stats import poisson
print(poisson.pmf(6, 4))   # 0.1042
print(poisson.pmf(0, 4))   # 0.0183`,
viz(box,P){P.ctl(box,[{k:'l',l:'Rate λ',min:.2,max:25,step:.1,v:4},{k:'k',l:'Highlight k',min:0,max:40,v:6}],(v,el,info)=>{
 const k=P.range(41),pm=k.map(i=>Math.exp(-v.l+i*Math.log(v.l)-P.gln(i+1)));
 P.plot(el,[P.B(k,pm,'',k.map(i=>i===v.k?C.rose:'rgba(143,122,168,.85)')),P.L(k,k.map(i=>P.npdf(i,v.l,Math.sqrt(v.l))),'normal approx',C.teal,{line:{dash:'dot',width:1.5}})],{xaxis:{title:'count k'},yaxis:{title:'probability'}});
 info.innerHTML=P.kv([['P(X = '+v.k+')',P.f(pm[v.k],4),1],['P(X ≤ '+v.k+')',P.f(P.sum(pm.slice(0,v.k+1)),4)],['mean = variance',v.l]]);
})}},

{id:'normal-distribution',m:'prob',t:'Normal distribution',
why:R`The bell curve. It appears whenever many small independent effects add up: heights, measurement errors, exam scores, averages of anything. Two numbers define it: the mean \(\mu\) (centre) and the standard deviation \(\sigma\) (width). The z-score \(z=(x-\mu)/\sigma\) says how many standard deviations a value is from the mean.`,
ex:R`<p>Adult heights: mean 170 cm, SD 10 cm. 185 cm is \(z=1.5\), taller than about 93% of people. Over 190 cm is \(z=2\): only about 2.3% of people.</p>`,
steps:[R`68–95–99.7 rule: 68% of values lie within \(1\sigma\), 95% within \(2\sigma\), 99.7% within \(3\sigma\).`,R`For 185 cm: \(z=(185-170)/10=1.5\).`,R`Look up the standard normal CDF: \(\Phi(1.5)=0.933\). So 93.3% are shorter.`,R`For 190 cm: \(z=2\), \(1-\Phi(2)=0.0228\).`,R`Between 160 and 180 cm is \(\pm1\sigma\): about 68%.`],
f:[R`f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}\qquad z=\frac{x-\mu}{\sigma}`],
code:R`from scipy.stats import norm
print(norm.cdf(185, 170, 10))   # 0.9332
print(norm.sf(190, 170, 10))    # 0.0228`,
note:'The rose area is P(X ≤ x). Move x to read off any percentile.',
viz(box,P){P.ctl(box,[{k:'m',l:'Mean μ',min:140,max:200,v:170},{k:'s',l:'SD σ',min:2,max:25,step:.5,v:10},{k:'x',l:'Value x',min:120,max:220,v:185}],(v,el,info)=>{
 const xs=P.ls(120,220,400),ys=xs.map(x=>P.npdf(x,v.m,v.s)),sh=xs.filter(x=>x<=v.x),z=(v.x-v.m)/v.s;
 P.plot(el,[P.L(sh,sh.map(x=>P.npdf(x,v.m,v.s)),'P(X ≤ x)',C.rose,{fill:'tozeroy',fillcolor:'rgba(255,143,163,.35)',line:{width:0}}),P.L(xs,ys,'density',C.ink)],{showlegend:false,xaxis:{title:'height (cm)'},shapes:[-2,-1,1,2].map(k=>({type:'line',x0:v.m+k*v.s,x1:v.m+k*v.s,y0:0,y1:1,yref:'paper',line:{color:C.dusk,dash:'dot',width:1}}))});
 info.innerHTML=P.kv([['z-score',P.f(z),1],['P(X ≤ x)',P.f(100*P.ncdf(z),1)+'%',1],['P(X > x)',P.f(100*(1-P.ncdf(z)),1)+'%']]);
})}},

{id:'exponential-uniform',m:'prob',t:'Uniform and exponential distributions',
why:R`In a <b>uniform</b> distribution every value in a range is equally likely: a random number between 0 and 1. The <b>exponential</b> distribution models waiting time until the next random event at rate \(\lambda\): next customer, next failure. It is <i>memoryless</i>: having waited already does not make the wait shorter.`,
ex:R`<p>Buses arrive at random, on average every 10 minutes (\(\lambda=0.1\) per minute). The chance you wait more than 15 minutes is \(e^{-1.5}=22\%\). If you have already waited 10 minutes, the chance of waiting another 15 is still 22%.</p>`,
steps:[R`Exponential tail: \(P(T>t)=e^{-\lambda t}\).`,R`With \(\lambda=0.1\), \(t=15\): \(e^{-1.5}\approx0.223\).`,R`Mean wait \(=1/\lambda=10\) min; median wait \(=\ln2/\lambda\approx6.9\) min (the long tail pulls the mean up).`,R`Memoryless: \(P(T>10+15\mid T>10)=e^{-2.5}/e^{-1}=e^{-1.5}\). Same answer.`,R`Compare a uniform wait on \([0,20]\) with the same mean of 10: \(P(T>15)=5/20=25\%\), and you can never wait more than 20.`],
f:[R`\text{Exp: }f(t)=\lambda e^{-\lambda t},\ P(T>t)=e^{-\lambda t},\ E[T]=1/\lambda\qquad \text{Uniform}[a,b]:\ f(x)=\frac{1}{b-a}`],
code:R`from scipy.stats import expon, uniform
print(expon.sf(15, scale=10))          # 0.2231
print(uniform.sf(15, loc=0, scale=20)) # 0.25`,
viz(box,P){P.ctl(box,[{k:'l',l:'Rate λ (per minute)',min:.02,max:.5,step:.01,v:.1},{k:'t',l:'Wait longer than t (min)',min:0,max:40,step:.5,v:15}],(v,el,info)=>{
 const b=2/v.l,xs=P.ls(0,50,400),tail=xs.filter(x=>x>=v.t);
 P.plot(el,[P.L(tail,tail.map(x=>v.l*Math.exp(-v.l*x)),'P(T > t)',C.rose,{fill:'tozeroy',fillcolor:'rgba(255,143,163,.35)',line:{width:0}}),P.L(xs,xs.map(x=>v.l*Math.exp(-v.l*x)),'exponential',C.ink),P.L(xs,xs.map(x=>x<=b?1/b:0),'uniform, same mean',C.teal,{line:{shape:'hv',dash:'dash'}})],{xaxis:{title:'waiting time (min)'}});
 info.innerHTML=P.kv([['exponential P(T > t)',P.f(100*Math.exp(-v.l*v.t),1)+'%',1],['uniform P(T > t)',P.f(100*Math.max(0,1-v.t/b),1)+'%'],['mean wait',P.f(1/v.l,1)+' min']]);
})}},

{id:'multivariate-normal',m:'prob',t:'Joint distributions and the multivariate normal',
why:R`Real data has several variables at once, and they move together. A <b>joint distribution</b> describes them together. The <b>multivariate normal</b> is the bell curve in many dimensions, shaped by a mean vector and a <b>covariance matrix</b>. Correlation tilts and squeezes the bell into a ridge.`,
ex:R`<p>Height (mean 170, SD 10) and weight (mean 65, SD 12) with correlation 0.7. Knowing someone is 180 cm tall moves your best guess of their weight from 65 to 73.4 kg, and narrows the uncertainty.</p>`,
steps:[R`Covariance \(=\rho\,\sigma_h\sigma_w=0.7\times10\times12=84\).`,R`Covariance matrix \(\Sigma=\begin{bmatrix}100&84\\84&144\end{bmatrix}\).`,R`Conditional mean: \(\mu_w+\rho\frac{\sigma_w}{\sigma_h}(h-\mu_h)=65+0.7\times1.2\times10=73.4\).`,R`Conditional SD: \(\sigma_w\sqrt{1-\rho^2}=12\times\sqrt{0.51}=8.57\), down from 12.`,R`Slicing the 3D bell at any height gives an ellipse; its axes are the eigenvectors of \(\Sigma\).`],
f:[R`f(\mathbf x)=\frac{1}{2\pi|\Sigma|^{1/2}}\exp\!\Big(-\tfrac12(\mathbf x-\boldsymbol\mu)^T\Sigma^{-1}(\mathbf x-\boldsymbol\mu)\Big)\qquad \Sigma=\begin{bmatrix}\sigma_x^2&\rho\sigma_x\sigma_y\\\rho\sigma_x\sigma_y&\sigma_y^2\end{bmatrix}`],
code:R`import numpy as np
cov = [[100, 84], [84, 144]]
xy = np.random.multivariate_normal([170, 65], cov, 1000)
print(np.corrcoef(xy.T)[0, 1])   # ~0.7`,
note:'Left: the density as a 3D hill. Right: 400 random samples from it. Push ρ toward ±1 and the hill becomes a knife-edge ridge.',
viz(box,P){P.ctl(box,[{k:'sx',l:'σx',min:.5,max:2,step:.1,v:1},{k:'sy',l:'σy',min:.5,max:2,step:.1,v:1},{k:'r',l:'Correlation ρ',min:-.95,max:.95,step:.05,v:.7}],(v,[a,b],info)=>{
 const g=P.ls(-3.5,3.5,45),d=(x,y)=>{const zx=x/v.sx,zy=y/v.sy,q=(zx*zx-2*v.r*zx*zy+zy*zy)/(1-v.r*v.r);return Math.exp(-q/2)/(2*Math.PI*v.sx*v.sy*Math.sqrt(1-v.r*v.r))};
 const z=g.map(y=>g.map(x=>d(x,y))),r=P.rng(5),sx=[],sy=[];for(let i=0;i<400;i++){const u=P.randn(r),w=P.randn(r);sx.push(v.sx*u);sy.push(v.sy*(v.r*u+Math.sqrt(1-v.r*v.r)*w))}
 P.plot(a,[{type:'surface',x:g,y:g,z,colorscale:CS,showscale:false,contours:{z:{show:true,usecolormap:true,project:{z:true}}}}],{scene:{camera:{eye:{x:1.5,y:-1.5,z:1.1}},zaxis:{title:'density'}}});
 P.plot(b,[{type:'contour',x:g,y:g,z,colorscale:CS,showscale:false,contours:{coloring:'lines'}},P.S(sx,sy,'samples',C.teal,{marker:{size:4,opacity:.6}})],{showlegend:false,xaxis:{scaleanchor:'y',range:[-3.5,3.5]},yaxis:{range:[-3.5,3.5]}});
 info.innerHTML=P.kv([['covariance',P.f(v.r*v.sx*v.sy),1],['sample correlation',P.f(P.sum(sx.map((x,i)=>x*sy[i]))/Math.sqrt(P.sum(sx.map(x=>x*x))*P.sum(sy.map(y=>y*y))))]]);
},{n:2,h:380})}},

{id:'law-of-large-numbers',m:'prob',t:'Law of large numbers',
why:R`Single random events are unpredictable, but averages of many are not. As the number of trials grows, the sample average settles on the true expected value. The typical error shrinks like \(1/\sqrt n\): to halve it you need four times the data.`,
ex:R`<p>A roulette wheel gives the casino a 2.7% edge. Any one spin can go either way, but over millions of spins the casino's takings settle extremely close to 2.7%. Insurance, polling and A/B testing rely on the same law.</p>`,
steps:[R`Flip a fair coin and track the share of heads.`,R`After 10 flips, getting 7 heads (0.7) is common.`,R`The standard error of the share is \(\sqrt{p(1-p)/n}\).`,R`\(n=100\): \(\sqrt{0.25/100}=0.05\), so most runs land in 0.40–0.60.`,R`\(n=10{,}000\): error 0.005, so most runs land in 0.49–0.51.`],
f:[R`\bar X_n=\frac1n\sum_{i=1}^nX_i\ \xrightarrow{\ n\to\infty\ }\ \mu\qquad \text{SE}(\bar X_n)=\frac{\sigma}{\sqrt n}`],
code:R`import numpy as np
flips = np.random.rand(10_000) < 0.5
running = flips.cumsum() / np.arange(1, 10_001)
print(running[[9, 99, 9_999]])`,
note:'Five independent runs of coin flips. The dotted funnel is ±2 standard errors around the true probability. The x-axis is on a log scale.',
viz(box,P){let seed=3;P.ctl(box,[{k:'p',l:'P(heads)',min:.05,max:.95,step:.05,v:.5},{btn:'New runs',k:'re'}],(v,el,info,ev)=>{
 if(ev==='re')seed+=7;const N=5000,r=P.rng(seed),xs=P.range(N).map(i=>i+1),tr=[];let last=[];
 for(let k=0;k<5;k++){let s=0;const y=xs.map(n=>{s+=r()<v.p?1:0;return s/n});last.push(y[N-1]);tr.push(P.L(xs,y,'run '+(k+1),PAL[k],{line:{width:1.5}}))}
 const se=xs.map(n=>2*Math.sqrt(v.p*(1-v.p)/n));
 tr.push(P.L(xs,se.map(s=>v.p+s),'',C.ink,{line:{dash:'dot',width:1},showlegend:false}),P.L(xs,se.map(s=>v.p-s),'',C.ink,{line:{dash:'dot',width:1},showlegend:false}));
 P.plot(el,tr,{xaxis:{type:'log',title:'number of flips'},yaxis:{range:[0,1],title:'share of heads'},showlegend:false});
 info.innerHTML=P.kv([['true p',v.p],['runs after 5,000 flips',last.map(x=>P.f(x,3)).join(', '),1]]);
})}},

{id:'central-limit-theorem',m:'prob',t:'Central limit theorem',
why:R`Take samples of size \(n\) from almost any distribution, however lopsided, and compute each sample's mean. Those means form a bell curve centred on the true mean, with spread \(\sigma/\sqrt n\). This is why the normal distribution is everywhere, and why confidence intervals and t-tests work on non-normal data.`,
ex:R`<p>Individual delivery times are skewed: most take 30 minutes, a few take two hours. But the <i>average</i> delivery time of 30 orders, day after day, follows a near-perfect bell curve. A manager can use normal-distribution maths on daily averages.</p>`,
steps:[R`Source: exponential with mean 1 and SD 1, heavily skewed.`,R`Draw \(n=30\) values and average them. Repeat thousands of times.`,R`The averages centre on 1, the true mean.`,R`Their spread is \(1/\sqrt{30}\approx0.183\).`,R`So about 95% of daily averages fall in \(1\pm1.96\times0.183\), i.e. 0.64 to 1.36.`],
f:[R`\bar X_n\ \approx\ \mathcal N\!\left(\mu,\ \frac{\sigma^2}{n}\right)\quad\text{for large }n`],
code:R`import numpy as np
means = np.random.exponential(1, (5000, 30)).mean(axis=1)
print(means.mean(), means.std())   # ~1.0  ~0.183`,
note:'Left: the population you sample from. Right: histogram of 3,000 sample means, with the bell curve the theorem predicts.',
viz(box,P){const src={exp:[r=>-Math.log(1-r()),1,1],uni:[r=>r(),.5,Math.sqrt(1/12)],bim:[r=>r()<.5?P.randn(r)*.4-2:P.randn(r)*.4+2,0,Math.sqrt(4+.16)],dice:[r=>Math.ceil(r()*6),3.5,Math.sqrt(35/12)]};
P.ctl(box,[{k:'s',l:'Population',opt:[['exp','Exponential (skewed)'],['uni','Uniform (flat)'],['bim','Two humps'],['dice','A die']]},{k:'n',l:'Sample size n',min:1,max:60,v:5}],(v,[a,b],info)=>{
 const [g,mu,sd]=src[v.s],r=P.rng(11),pop=P.range(4000).map(()=>g(r)),ms=P.range(3000).map(()=>{let s=0;for(let i=0;i<v.n;i++)s+=g(r);return s/v.n});
 const se=sd/Math.sqrt(v.n),xs=P.ls(mu-4*se,mu+4*se,200);
 P.plot(a,[{type:'histogram',x:pop,marker:{color:C.dusk},histnorm:'probability density',nbinsx:50}],{showlegend:false,title:{text:'population',font:{size:13}}});
 P.plot(b,[{type:'histogram',x:ms,marker:{color:'rgba(255,143,163,.7)'},histnorm:'probability density',nbinsx:45,name:'sample means'},P.L(xs,xs.map(x=>P.npdf(x,mu,se)),'CLT prediction',C.teal)],{showlegend:false,title:{text:'means of samples of '+v.n,font:{size:13}}});
 info.innerHTML=P.kv([['mean of means',P.f(P.mean(ms),3)],['SD of means',P.f(P.sd(ms),3),1],['σ/√n predicted',P.f(se,3)]]);
},{n:2,h:320})}},

{id:'entropy',m:'prob',t:'Entropy, cross-entropy and KL divergence',
why:R`<b>Entropy</b> measures uncertainty: how surprised you are on average by an outcome, in bits. <b>Cross-entropy</b> measures how surprised you are when you believe a distribution \(q\) but reality follows \(p\): it is the loss used to train every classifier. <b>KL divergence</b> is the gap between the two, the extra surprise caused by believing the wrong thing.`,
ex:R`<p>A desert town where it is always sunny has zero entropy: the forecast tells you nothing new. A fair coin has 1 bit. An image classifier that says "cat 80%" for a real cat pays a loss of \(-\ln0.8=0.22\); one that says "cat 10%" pays \(-\ln0.1=2.30\).</p>`,
steps:[R`Fair coin \(p=(0.5,0.5)\): \(H=-2\times0.5\log_2 0.5=1\) bit.`,R`Biased coin \(p=(0.9,0.1)\): \(H=-(0.9\log_2 0.9+0.1\log_2 0.1)=0.137+0.332=0.469\) bits. Less uncertain.`,R`Now predict with \(q=(0.5,0.5)\) when truth is \(p=(0.9,0.1)\): cross-entropy \(H(p,q)=-(0.9\log_2 0.5+0.1\log_2 0.5)=1\) bit.`,R`KL divergence \(=H(p,q)-H(p)=1-0.469=0.531\) bits wasted by the wrong belief.`,R`Cross-entropy is smallest when \(q=p\); that is why minimising it makes a model's probabilities match reality.`],
f:[R`H(p)=-\sum_x p(x)\log p(x)\qquad H(p,q)=-\sum_x p(x)\log q(x)\qquad D_{KL}(p\|q)=\sum_x p(x)\log\frac{p(x)}{q(x)}`],
code:R`import numpy as np
from scipy.stats import entropy
p, q = [0.9, 0.1], [0.5, 0.5]
print(entropy(p, base=2), entropy(p, q, base=2))   # 0.469 0.531`,
viz(box,P){P.ctl(box,[{k:'p',l:'True P(heads) p',min:.01,max:.99,step:.01,v:.9},{k:'q',l:'Model belief q',min:.01,max:.99,step:.01,v:.5}],(v,[a,b],info)=>{
 const H=p=>-(p*Math.log2(p)+(1-p)*Math.log2(1-p)),X=(p,q)=>-(p*Math.log2(q)+(1-p)*Math.log2(1-q)),xs=P.ls(.005,.995,200);
 P.plot(a,[P.L(xs,xs.map(H),'entropy H(p)',C.teal),P.S([v.p],[H(v.p)],'',C.rose,{showlegend:false,marker:{size:12}})],{xaxis:{title:'p'},yaxis:{title:'bits'},showlegend:false,title:{text:'entropy of a coin',font:{size:13}}});
 P.plot(b,[P.L(xs,xs.map(q=>X(v.p,q)),'cross-entropy H(p, q)',C.rose),P.L([0,1],[H(v.p),H(v.p)],'H(p): best possible',C.teal,{line:{dash:'dot'}}),P.S([v.q],[X(v.p,v.q)],'',C.sun,{showlegend:false,marker:{size:12}})],{xaxis:{title:'model belief q'},yaxis:{range:[0,4]}});
 info.innerHTML=P.kv([['H(p)',P.f(H(v.p),3)+' bits'],['H(p, q)',P.f(X(v.p,v.q),3)+' bits'],['KL(p ‖ q)',P.f(X(v.p,v.q)-H(v.p),3)+' bits',1]]);
},{n:2,h:320})}}
);
}
