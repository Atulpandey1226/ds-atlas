{
const tinv=(p,df)=>{let lo=-50,hi=50;for(let i=0;i<90;i++){const m=(lo+hi)/2;P.tcdf(m,df)<p?lo=m:hi=m}return(lo+hi)/2};
const comb=(n,k)=>Math.exp(P.gln(n+1)-P.gln(k+1)-P.gln(n-k+1));
T.push(
{id:'mean-median-mode',m:'stats',t:'Mean, median and mode',
why:R`Three ways to say "typical value". The <b>mean</b> is the balance point: add everything and divide. The <b>median</b> is the middle value once sorted: half above, half below. The <b>mode</b> is the most common value. When data has extreme values, the mean gets dragged; the median does not.`,
ex:R`<p>Nine staff earn between ₹30k and ₹50k a month; their mean and median are both about ₹40k. The CEO joins at ₹5 lakh. Now the mean is ₹86k, which describes nobody, while the median barely moves to ₹41k. That is why "median household income" is reported, not the mean.</p>`,
steps:[R`Salaries (₹k): 30, 32, 35, 38, 40, 42, 45, 48, 50. Sum = 360.`,R`Mean = 360 / 9 = 40. Median = the 5th value = 40.`,R`Add the CEO at 500. Sum = 860, mean = 860 / 10 = 86.`,R`Median of 10 values = average of the 5th and 6th = (40 + 42) / 2 = 41.`,R`Mode: the most frequent value. Useful for categories, such as the most sold shoe size.`,R`Rule of thumb: mean > median signals a long right tail (right skew).`],
f:[R`\bar x=\frac1n\sum_{i=1}^n x_i\qquad \text{median}=x_{((n+1)/2)}\ \text{(sorted; average the two middle values if }n\text{ is even)}`],
code:R`import numpy as np, statistics as st
s = [30, 32, 35, 38, 40, 42, 45, 48, 50, 500]
print(np.mean(s), np.median(s), st.mode([7, 8, 8, 9]))   # 86.0 41.0 8`,
viz(box,P){P.ctl(box,[{k:'c',l:'CEO salary (₹k)',min:50,max:1000,step:10,v:500}],(v,el,info)=>{
 const s=[30,32,35,38,40,42,45,48,50,v.c],m=P.mean(s),md=P.q(s,.5);
 P.plot(el,[P.S(s,s.map((_,i)=>i===9?.2:0),'salaries',s.map((_,i)=>i===9?C.sun:C.ink),{marker:{size:12}}),P.L([m,m],[-1,1],'mean',C.rose,{line:{width:3}}),P.L([md,md],[-1,1],'median',C.teal,{line:{width:3}})],{yaxis:{visible:false,range:[-1,1]},xaxis:{title:'monthly salary (₹ thousand)'},annotations:[{x:m,y:.8,text:'mean '+P.f(m,0),showarrow:false,font:{color:C.rose},xanchor:'left'},{x:md,y:-.8,text:'median '+P.f(md,0),showarrow:false,font:{color:C.teal},xanchor:'left'}]});
 info.innerHTML=P.kv([['mean',P.f(m,1),1],['median',P.f(md,1)],['gap',P.f(m-md,1)]]);
},{h:260})}},

{id:'variance-sd',m:'stats',t:'Variance and standard deviation',
why:R`Two classes can have the same average score and be completely different: one all near the average, the other spread from 40 to 100. <b>Variance</b> is the average squared distance from the mean. <b>Standard deviation</b> is its square root, back in the original units: the typical distance from the average.`,
ex:R`<p>Two delivery services both average 30 minutes. One has an SD of 2 minutes, the other 15. You would pick the first for anything time-critical: the SD is the risk.</p>`,
steps:[R`Data: 2, 4, 4, 4, 5, 5, 7, 9. Mean = 40 / 8 = 5.`,R`Deviations from the mean: −3, −1, −1, −1, 0, 0, 2, 4. They always sum to 0, which is why we square them.`,R`Squares: 9, 1, 1, 1, 0, 0, 4, 16. Sum = 32.`,R`Population variance = 32 / 8 = 4. SD = 2.`,R`Sample variance divides by \(n-1\): 32 / 7 = 4.57, SD = 2.14. The \(n-1\) (Bessel's correction) makes up for the sample mean sitting closer to its own data than the true mean does.`],
f:[R`\sigma^2=\frac1n\sum(x_i-\mu)^2\qquad s^2=\frac{1}{n-1}\sum(x_i-\bar x)^2\qquad s=\sqrt{s^2}`],
code:R`import numpy as np
x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
print(x.var(), x.std())               # 4.0 2.0
print(x.var(ddof=1), x.std(ddof=1))   # 4.571 2.138`,
note:'Each line is one student’s distance from the class mean. The SD is roughly the typical length of these lines.',
viz(box,P){const r=P.rng(4),base=P.range(25).map(()=>P.randn(r));P.ctl(box,[{k:'s',l:'Spread of the class',min:0,max:20,step:.5,v:8}],(v,el,info)=>{
 const raw=base.map(z=>70+v.s*z),m=P.mean(raw),y=raw.map(x=>x-m+70),x=P.range(25).map(i=>i+1),lx=[],ly=[];y.forEach((s,i)=>{lx.push(i+1,i+1,null);ly.push(70,s,null)});
 P.plot(el,[P.L(lx,ly,'deviation',C.dusk,{line:{width:1.5}}),P.S(x,y,'score',C.rose),P.L([0,26],[70,70],'mean',C.teal)],{showlegend:false,xaxis:{title:'student'},yaxis:{range:[10,130],title:'score'}});
 info.innerHTML=P.kv([['mean',P.f(P.mean(y),1)],['variance',P.f(P.vr(y,1),1)],['standard deviation',P.f(P.sd(y,1),1),1]]);
},{h:320})}},

{id:'percentiles-boxplot',m:'stats',t:'Percentiles, IQR and box plots',
why:R`The \(p\)th percentile is the value below which \(p\%\) of the data falls. The quartiles Q1, Q2 (median) and Q3 cut sorted data into four equal groups. The <b>interquartile range</b> IQR = Q3 − Q1 measures the spread of the middle half and ignores extremes. A box plot draws all of this, and flags outliers beyond 1.5 × IQR.`,
ex:R`<p>A doctor says your child's weight is at the 75th percentile: heavier than 75% of children of the same age. Exam boards report percentiles because they compare you with everyone else regardless of how hard the paper was.</p>`,
steps:[R`Sorted data: 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 30 (11 values).`,R`Median: the 6th value = 7.`,R`Q1 sits at position \(0.25\times(11-1)=2.5\) (counting from 0): halfway between 4 and 5 = 4.5. Q3 at position 7.5: halfway between 9 and 10 = 9.5.`,R`IQR = 9.5 − 4.5 = 5.`,R`Fences: Q1 − 1.5 × IQR = −3 and Q3 + 1.5 × IQR = 17.`,R`30 is above 17, so it is plotted as an outlier dot. The whisker stops at 12, the largest value inside the fence.`],
f:[R`\text{IQR}=Q_3-Q_1\qquad \text{outlier if }x<Q_1-1.5\,\text{IQR}\ \text{ or }\ x>Q_3+1.5\,\text{IQR}`],
code:R`import numpy as np
x = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 30]
q1, q3 = np.percentile(x, [25, 75])
print(q1, q3, q3 + 1.5 * (q3 - q1))   # 4.5 9.5 17.0`,
viz(box,P){P.ctl(box,[{k:'o',l:'Largest value',min:12,max:40,v:30}],(v,el,info)=>{
 const x=[2,3,4,5,6,7,8,9,10,12,v.o],q1=P.q(x,.25),q3=P.q(x,.75),f=q3+1.5*(q3-q1);
 P.plot(el,[{type:'box',x,name:'',boxpoints:'all',jitter:.3,pointpos:-1.8,marker:{color:C.rose,size:8},line:{color:C.teal},fillcolor:'rgba(111,214,196,.15)',quartilemethod:'linear'}],{showlegend:false,yaxis:{visible:false},xaxis:{title:'value'},shapes:[{type:'line',x0:f,x1:f,y0:0,y1:1,yref:'paper',line:{color:C.sun,dash:'dash'}}],annotations:[{x:f,y:1,yref:'paper',text:'upper fence',showarrow:false,font:{color:C.sun},yanchor:'bottom'}]});
 info.innerHTML=P.kv([['Q1',P.f(q1,1)],['median',P.f(P.q(x,.5),1)],['Q3',P.f(q3,1)],['IQR',P.f(q3-q1,1)],['outlier?',v.o>f?'yes':'no',1]]);
},{h:260})}},

{id:'skewness-kurtosis',m:'stats',t:'Skewness and kurtosis',
why:R`<b>Skewness</b> measures lopsidedness. Right (positive) skew has a long tail of large values and the mean sits above the median; left skew is the mirror. <b>Kurtosis</b> measures how heavy the tails are: high kurtosis means extreme values happen more often than a bell curve predicts.`,
ex:R`<p>Incomes are right-skewed: most people earn modest amounts, a few earn enormous amounts. Marks on an easy test are left-skewed. Daily stock returns have heavy tails: crashes happen far more often than a normal distribution would allow, which is why risk models built on the bell curve fail in a crisis.</p>`,
steps:[R`Data: 1, 2, 3, 10. Mean = 4.`,R`Population SD = \(\sqrt{(9+4+1+36)/4}=\sqrt{12.5}=3.54\).`,R`z-scores: −0.85, −0.57, −0.28, 1.70.`,R`Cube them: −0.61, −0.18, −0.02, 4.89. Cubing keeps the sign and lets the big value dominate.`,R`Skewness = average of the cubes = 4.07 / 4 ≈ 1.02: positive, a right tail.`,R`Kurtosis is the average of \(z^4\); subtract 3 to get excess kurtosis, which is 0 for a normal distribution.`],
f:[R`\text{skew}=\frac1n\sum\left(\frac{x_i-\bar x}{s}\right)^3\qquad \text{excess kurtosis}=\frac1n\sum\left(\frac{x_i-\bar x}{s}\right)^4-3`],
code:R`from scipy.stats import skew, kurtosis
print(skew([1, 2, 3, 10]))       # 1.018
print(kurtosis([1, 2, 3, 10]))   # excess kurtosis`,
viz(box,P){P.ctl(box,[{k:'a',l:'Skew',min:-8,max:8,step:.5,v:4},{k:'df',l:'Tail lightness (lower = heavier tails)',min:3,max:40,v:40}],(v,el,info)=>{
 const r=P.rng(9),d=v.a/Math.sqrt(1+v.a*v.a),x=P.range(4000).map(()=>{const sn=d*Math.abs(P.randn(r))+Math.sqrt(1-d*d)*P.randn(r);let c=0;for(let i=0;i<v.df;i++)c+=P.randn(r)**2;return sn*Math.sqrt(v.df/c)});
 const m=P.mean(x),s=P.sd(x),md=P.q(x,.5),sk=P.mean(x.map(t=>((t-m)/s)**3)),ku=P.mean(x.map(t=>((t-m)/s)**4))-3;
 P.plot(el,[{type:'histogram',x,nbinsx:80,marker:{color:C.dusk},name:'data'},P.L([m,m],[0,1],'mean',C.rose,{yaxis:'y2'}),P.L([md,md],[0,1],'median',C.teal,{yaxis:'y2'})],{yaxis2:{overlaying:'y',range:[0,1],visible:false},xaxis:{range:[-5,5]}});
 info.innerHTML=P.kv([['skewness',P.f(sk),1],['excess kurtosis',P.f(ku)],['mean − median',P.f(m-md,3)]]);
})}},

{id:'correlation',m:'stats',t:'Covariance and correlation',
why:R`<b>Covariance</b> asks: when x is above its average, is y usually above its average too? <b>Correlation</b> \(r\) rescales covariance to lie between −1 and +1, so it is unit-free. It only measures <i>straight-line</i> relationships, and it never proves cause and effect.`,
ex:R`<p>Ice cream sales and drownings are strongly correlated. Ice cream does not cause drowning; hot weather drives both. Correlation is a clue to investigate, not a conclusion.</p>`,
steps:[R`x = 1, 2, 3, 4, 5 and y = 2, 4, 5, 4, 5. Means: \(\bar x=3\), \(\bar y=4\).`,R`Deviations: dx = −2, −1, 0, 1, 2 and dy = −2, 0, 1, 0, 1.`,R`Products dx·dy: 4, 0, 0, 0, 2. Sum = 6. Sample covariance = 6 / 4 = 1.5.`,R`\(\sum dx^2=10\), \(\sum dy^2=6\).`,R`\(r=6/\sqrt{10\times6}=6/7.75=0.775\): a fairly strong positive relationship.`,R`Choose "curved" in the chart: y = x² has a perfect relationship but \(r\approx0\), because it is not a straight line.`],
f:[R`\text{cov}(x,y)=\frac{1}{n-1}\sum(x_i-\bar x)(y_i-\bar y)\qquad r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\sum(y_i-\bar y)^2}}`],
code:R`import numpy as np
x, y = [1, 2, 3, 4, 5], [2, 4, 5, 4, 5]
print(np.cov(x, y)[0, 1], np.corrcoef(x, y)[0, 1])   # 1.5 0.775`,
viz(box,P){P.ctl(box,[{k:'pat',l:'Pattern',opt:[['lin','Straight line'],['cur','Curved (y = x²)'],['out','Line plus one outlier']]},{k:'r',l:'Target correlation',min:-1,max:1,step:.05,v:.7},{k:'n',l:'Points',min:10,max:300,step:10,v:100}],(v,el,info)=>{
 const g=P.rng(2),x=[],y=[];for(let i=0;i<v.n;i++){const a=P.randn(g),b=P.randn(g);x.push(a);y.push(v.pat==='cur'?a*a+.3*b:v.r*a+Math.sqrt(1-v.r*v.r)*b)}
 if(v.pat==='out'){x.push(6);y.push(-6*Math.sign(v.r||1))}
 const mx=P.mean(x),my=P.mean(y),sxy=P.sum(x.map((a,i)=>(a-mx)*(y[i]-my))),sxx=P.sum(x.map(a=>(a-mx)**2)),syy=P.sum(y.map(b=>(b-my)**2)),r=sxy/Math.sqrt(sxx*syy),b1=sxy/sxx;
 P.plot(el,[P.S(x,y,'data',C.rose,{marker:{size:6,opacity:.75}}),P.L([-3.5,6.5],[-3.5,6.5].map(t=>my+b1*(t-mx)),'best-fit line',C.teal)],{showlegend:false,xaxis:{range:[-3.5,6.5]}});
 info.innerHTML=P.kv([['correlation r',P.f(r,3),1],['covariance',P.f(sxy/(x.length-1),3)],['r²',P.f(r*r,3)]]);
})}},

{id:'sampling',m:'stats',t:'Populations, samples and sampling bias',
why:R`We rarely see the whole <b>population</b>; we study a <b>sample</b>. If every member had an equal chance of being picked (a simple random sample), the sample mean is right on average and its error shrinks as the sample grows. If the selection is biased, you get confidently wrong answers, and more data does not fix it.`,
ex:R`<p>In 1936 the <i>Literary Digest</i> polled about 2.4 million people, mostly from phone books and car registrations, and predicted a landslide for Landon. Roosevelt won with about 61% of the vote. Phone and car owners were wealthier than average: a huge sample, badly chosen.</p>`,
steps:[R`Population: 10,000 incomes with a true mean (the dashed line in the chart).`,R`Random sampling: pick \(n\) people with equal chance, average their incomes, repeat 300 times.`,R`The averages scatter evenly around the truth; the scatter shrinks as \(n\) grows.`,R`Biased sampling: richer people are more likely to answer. Now the averages cluster around the wrong value.`,R`Raising \(n\) makes the biased estimate more <i>precise</i> but not more <i>accurate</i>. Fixes: random selection, stratified sampling (sample within groups) or reweighting.`],
f:[R`E[\bar x]=\mu\ \text{(random sampling)}\qquad \text{SE}(\bar x)=\frac{\sigma}{\sqrt n}\qquad \text{bias}=E[\hat\theta]-\theta`],
code:R`import pandas as pd
pop = pd.read_csv("people.csv")
srs = pop.sample(n=200, random_state=0)
strat = pop.groupby("region", group_keys=False).sample(frac=0.02)`,
viz(box,P){const r=P.rng(21),pop=P.range(10000).map(()=>Math.exp(10.3+.6*P.randn(r))/1000),mu=P.mean(pop),mx=Math.max(...pop);
P.ctl(box,[{k:'how',l:'Sampling method',opt:[['rand','Simple random'],['bias','Richer people answer more']]},{k:'n',l:'Sample size n',min:10,max:1000,step:10,v:50}],(v,el,info)=>{
 const g=P.rng(5),est=P.range(300).map(()=>{let s=0,c=0;while(c<v.n){const p=pop[Math.floor(g()*pop.length)];if(v.how==='rand'||g()<p/mx*3){s+=p;c++}}return s/v.n});
 P.plot(el,[{type:'histogram',x:est,nbinsx:40,marker:{color:v.how==='rand'?C.teal:C.rose},name:'sample means'},P.L([mu,mu],[0,1],'true mean',C.ink,{yaxis:'y2',line:{dash:'dash'}})],{showlegend:false,yaxis2:{overlaying:'y',range:[0,1],visible:false},xaxis:{title:'estimated mean income (₹ thousand)',range:[mu*.6,mu*2.2]}});
 info.innerHTML=P.kv([['true mean',P.f(mu,1)],['average estimate',P.f(P.mean(est),1),1],['bias',P.f(P.mean(est)-mu,1)],['spread (SE)',P.f(P.sd(est),2)]]);
},{h:320})}},

{id:'confidence-intervals',m:'stats',t:'Confidence intervals',
why:R`A single estimate like "mean = 1200" hides its uncertainty. A <b>confidence interval</b> gives a range: estimate ± margin of error. "95% confidence" is a promise about the <i>method</i>: if you repeated the study many times, 95% of the intervals would contain the true value.`,
ex:R`<p>A poll reports 52% support with a margin of ±3 points at 95% confidence. The interval 49% to 55% includes 50%, so the race is too close to call, even though the headline number is above half.</p>`,
steps:[R`Sample of \(n=100\) light bulbs: mean life \(\bar x=1200\) h, SD \(s=100\) h.`,R`Standard error: \(s/\sqrt n=100/10=10\) h.`,R`For 95% confidence with 99 degrees of freedom, \(t^*=1.984\).`,R`Margin = \(1.984\times10=19.8\) h.`,R`Interval: \(1200\pm19.8=[1180.2,\ 1219.8]\) h.`,R`Four times the sample (\(n=400\)) halves the margin. Higher confidence (99%) widens it.`],
f:[R`\bar x\ \pm\ t^*_{n-1}\,\frac{s}{\sqrt n}\qquad \text{proportion: }\hat p\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}}`],
code:R`import numpy as np
from scipy import stats
x = np.random.normal(1200, 100, 100)
print(stats.t.interval(0.95, len(x)-1, loc=x.mean(), scale=stats.sem(x)))`,
note:'Fifty studies, each drawing its own sample from a population whose true mean is 50. Teal intervals caught the truth; rose ones missed it.',
viz(box,P){let seed=1;P.ctl(box,[{k:'n',l:'Sample size n',min:5,max:200,v:30},{k:'cl',l:'Confidence level %',min:50,max:99,v:95},{btn:'New studies',k:'re'}],(v,el,info,ev)=>{
 if(ev==='re')seed++;const r=P.rng(seed),t=tinv(1-(1-v.cl/100)/2,v.n-1),lx=[],ly=[],mx=[],my=[];let hit=0,w=0;
 for(let k=0;k<50;k++){const x=P.range(v.n).map(()=>50+10*P.randn(r)),m=P.mean(x),e=t*P.sd(x,1)/Math.sqrt(v.n),ok=m-e<=50&&m+e>=50;hit+=ok;w+=2*e;(ok?lx:mx).push(m-e,m+e,null);(ok?ly:my).push(k,k,null)}
 P.plot(el,[P.L(lx,ly,'contains 50',C.teal,{line:{width:3}}),P.L(mx,my,'misses 50',C.rose,{line:{width:3}}),P.L([50,50],[-1,50],'true mean',C.ink,{line:{dash:'dash',width:1}})],{yaxis:{visible:false},xaxis:{range:[35,65]},showlegend:false});
 info.innerHTML=P.kv([['intervals containing the truth',hit+' / 50',1],['expected',P.f(v.cl/2,1)+' / 50'],['average width',P.f(w/50,2)],['t*',P.f(t,3)]]);
})}},

{id:'hypothesis-testing',m:'stats',t:'Hypothesis testing and p-values',
why:R`Start by assuming nothing interesting is going on: the <b>null hypothesis</b> \(H_0\). Then ask: if \(H_0\) were true, how surprising is my data? The <b>p-value</b> is the probability of results at least as extreme as yours under \(H_0\). A small p-value (below a chosen \(\alpha\), often 0.05) counts as evidence against \(H_0\). It is not the probability that \(H_0\) is true.`,
ex:R`<p>A friend's coin lands heads 60 times in 100 flips. Is it rigged? If it were fair, 60 or more heads (or 40 or fewer) happens only about 5.7% of the time. That is borderline: suspicious, but not strong evidence at the 5% level.</p>`,
steps:[R`\(H_0\): the coin is fair, \(p=0.5\). \(H_1\): it is not, \(p\neq0.5\) (two-sided).`,R`Under \(H_0\), heads in 100 flips is Binomial(100, 0.5): mean 50, SD 5.`,R`Observed 60. Normal approximation: \(z=(60-50)/5=2\), two-sided \(p\approx0.046\).`,R`The exact binomial gives \(P(X\ge60)+P(X\le40)=0.057\). Small samples and discrete data make the approximation slightly off.`,R`At \(\alpha=0.05\) the exact test does not reject \(H_0\). Say "not enough evidence", never "proved fair".`],
f:[R`p=P\big(\text{statistic at least as extreme as observed}\mid H_0\big)\qquad \text{reject }H_0\text{ if }p<\alpha`],
code:R`from scipy.stats import binomtest
print(binomtest(60, 100, 0.5).pvalue)   # 0.0569`,
note:'Bars show how often each head count would occur with a fair coin. Rose bars are the results at least as extreme as yours: their total height is the p-value.',
viz(box,P){P.ctl(box,[{k:'n',l:'Flips n',min:10,max:400,step:10,v:100},{k:'k',l:'Heads observed',min:0,max:400,v:60},{k:'side',l:'Alternative',opt:[['two','Two-sided (p ≠ 0.5)'],['up','One-sided (p > 0.5)']]}],(v,el,info)=>{
 const k=Math.min(v.k,v.n),xs=P.range(v.n+1),pm=xs.map(i=>comb(v.n,i)*.5**v.n),d=Math.abs(k-v.n/2),ext=i=>v.side==='two'?Math.abs(i-v.n/2)>=d-1e-9:i>=k,p=Math.min(1,P.sum(xs.filter(ext).map(i=>pm[i])));
 P.plot(el,[P.B(xs,pm,'',xs.map(i=>ext(i)?C.rose:'rgba(143,122,168,.6)'))],{showlegend:false,xaxis:{title:'heads',range:[Math.max(0,v.n/2-4.5*Math.sqrt(v.n)/2*2),Math.min(v.n,v.n/2+4.5*Math.sqrt(v.n))]},yaxis:{title:'probability if fair'}});
 info.innerHTML=P.kv([['p-value',P.f(p,4),1],['z',P.f((k-v.n/2)/(Math.sqrt(v.n)/2))],['verdict at α = 0.05',p<.05?'reject H₀':'not enough evidence']]);
})}},

{id:'t-test',m:'stats',t:'t-tests',
why:R`A t-test asks whether a difference in means is bigger than the noise. It divides the difference by its standard error to get a signal-to-noise ratio \(t\). Big \(|t|\) means the difference is unlikely to be chance. Use the one-sample test against a fixed value, the two-sample (Welch) test for two independent groups, and the paired test for before/after on the same people.`,
ex:R`<p>A school tries a new teaching method. Group A (20 students) averages 78, group B (20 students, old method) averages 72, both with SD 10. A 6-point gap looks good, but \(t=1.90\), \(p\approx0.065\): with groups this small it could easily be luck. More students would settle it.</p>`,
steps:[R`Difference in means: \(78-72=6\).`,R`Standard error: \(\sqrt{s_A^2/n_A+s_B^2/n_B}=\sqrt{100/20+100/20}=\sqrt{10}=3.16\).`,R`\(t=6/3.16=1.90\).`,R`Degrees of freedom (Welch) ≈ 38.`,R`Two-sided p-value from the t distribution: about 0.065. Not significant at 5%.`,R`With 50 students per group the SE drops to 2, \(t=3\), \(p\approx0.003\): the same gap becomes convincing.`],
f:[R`t=\frac{\bar x_A-\bar x_B}{\sqrt{s_A^2/n_A+s_B^2/n_B}}`],
code:R`from scipy import stats
a = stats.norm.rvs(78, 10, 20, random_state=1)
b = stats.norm.rvs(72, 10, 20, random_state=2)
print(stats.ttest_ind(a, b, equal_var=False))`,
viz(box,P){P.ctl(box,[{k:'d',l:'Difference in means',min:0,max:15,step:.5,v:6},{k:'s',l:'SD in each group',min:2,max:25,v:10},{k:'n',l:'Students per group',min:3,max:200,v:20}],(v,[a,b],info)=>{
 const se=Math.sqrt(2*v.s*v.s/v.n),t=v.d/se,df=Math.max(1,2*v.n-2),p=2*(1-P.tcdf(Math.abs(t),df)),xs=P.ls(40,110,300),ts=P.ls(-6,6,300),tail=ts.filter(x=>Math.abs(x)>=Math.abs(t));
 P.plot(a,[P.L(xs,xs.map(x=>P.npdf(x,72,v.s)),'group B (old)',C.teal,{fill:'tozeroy',fillcolor:'rgba(111,214,196,.15)'}),P.L(xs,xs.map(x=>P.npdf(x,72+v.d,v.s)),'group A (new)',C.rose,{fill:'tozeroy',fillcolor:'rgba(255,143,163,.15)'})],{yaxis:{visible:false},xaxis:{title:'score'}});
 P.plot(b,[P.L(ts,ts.map(x=>P.tpdf(x,df)),'t distribution if no real difference',C.ink),P.L(tail.filter(x=>x>0),tail.filter(x=>x>0).map(x=>P.tpdf(x,df)),'p-value area',C.rose,{fill:'tozeroy',line:{width:0}}),P.L(tail.filter(x=>x<0),tail.filter(x=>x<0).map(x=>P.tpdf(x,df)),'',C.rose,{fill:'tozeroy',line:{width:0},showlegend:false}),P.L([t,t],[0,.42],'your t',C.sun,{line:{dash:'dash'}})],{xaxis:{title:'t'},yaxis:{visible:false}});
 info.innerHTML=P.kv([['t',P.f(t),1],['degrees of freedom',df],['p-value',p<1e-4?'< 0.0001':P.f(p,4),1],['significant at 5%?',p<.05?'yes':'no']]);
},{n:2,h:300})}},

{id:'type-errors-power',m:'stats',t:'Type I and II errors and power',
why:R`Every test can be wrong in two ways. A <b>Type I error</b> (false positive) rejects a true \(H_0\); its rate is \(\alpha\). A <b>Type II error</b> (false negative) misses a real effect; its rate is \(\beta\). <b>Power</b> \(=1-\beta\) is the chance of detecting an effect that really exists. Power grows with sample size, effect size and \(\alpha\).`,
ex:R`<p>A smoke alarm. A false alarm when you burn toast is a Type I error. Sleeping through a real fire is a Type II error. Make the alarm less sensitive and you get fewer false alarms but miss more fires. The only way to improve both at once is a better sensor: in statistics, more data.</p>`,
steps:[R`One-sided z-test with \(\alpha=0.05\): reject when \(z>1.645\).`,R`Suppose the true effect is \(d=0.5\) standard deviations and \(n=25\).`,R`Under \(H_1\) the test statistic centres at \(d\sqrt n=0.5\times5=2.5\).`,R`Power \(=P(Z>1.645-2.5)=P(Z>-0.855)=0.80\).`,R`So \(\beta=0.20\): a 20% chance of missing this real effect.`,R`Sample size for 80% power: \(n=\left(\frac{z_{1-\alpha}+z_{1-\beta}}{d}\right)^2=\left(\frac{1.645+0.842}{0.5}\right)^2\approx25\).`],
f:[R`\alpha=P(\text{reject }H_0\mid H_0)\qquad \beta=P(\text{keep }H_0\mid H_1)\qquad \text{power}=1-\beta=\Phi\!\left(d\sqrt n-z_{1-\alpha}\right)`],
code:R`from statsmodels.stats.power import NormalIndPower
print(NormalIndPower().solve_power(effect_size=0.5, alpha=0.05,
                                   power=0.8, alternative='larger'))`,
note:'Left curve: the statistic when H₀ is true. Right curve: when the effect is real. Rose = α (false alarms), dusk = β (misses), teal = power.',
viz(box,P){P.ctl(box,[{k:'a',l:'α (false alarm rate)',min:.01,max:.2,step:.01,v:.05},{k:'d',l:'Effect size d',min:0,max:1.5,step:.05,v:.5},{k:'n',l:'Sample size n',min:2,max:100,v:25}],(v,el,info)=>{
 const c=P.ninv(1-v.a),mu=v.d*Math.sqrt(v.n),xs=P.ls(-4,Math.max(6,mu+4),400),L=xs.filter(x=>x<c),Rr=xs.filter(x=>x>=c),pw=1-P.ncdf(c-mu);
 P.plot(el,[P.L(Rr,Rr.map(x=>P.npdf(x,mu)),'power',C.teal,{fill:'tozeroy',fillcolor:'rgba(111,214,196,.35)',line:{width:0}}),P.L(L,L.map(x=>P.npdf(x,mu)),'β (miss)',C.dusk,{fill:'tozeroy',fillcolor:'rgba(143,122,168,.45)',line:{width:0}}),P.L(Rr,Rr.map(x=>P.npdf(x)),'α (false alarm)',C.rose,{fill:'tozeroy',fillcolor:'rgba(255,143,163,.6)',line:{width:0}}),P.L(xs,xs.map(x=>P.npdf(x)),'H₀ true',C.ink,{line:{width:1.5}}),P.L(xs,xs.map(x=>P.npdf(x,mu)),'effect real',C.sun,{line:{width:1.5}}),P.L([c,c],[0,.42],'critical value',C.ink,{line:{dash:'dash',width:1}})],{yaxis:{visible:false},xaxis:{title:'test statistic z'}});
 info.innerHTML=P.kv([['α',P.f(v.a,2)],['β',P.f(1-pw,3)],['power',P.f(100*pw,1)+'%',1],['critical z',P.f(c,3)]]);
})}},

{id:'chi-square',m:'stats',t:'Chi-square test',
why:R`The chi-square test compares observed counts with the counts you would expect if there were no relationship. Big gaps between observed and expected, relative to the expected, produce a large \(\chi^2\). Use it for categorical data: is product preference related to region, is a die fair, does a website variant change which plan people pick?`,
ex:R`<p>100 shoppers: men chose product A 30 times and B 20 times; women chose A 20 times and B 30 times. Is preference related to gender? \(\chi^2=4\), \(p=0.046\): modest evidence that it is.</p>`,
steps:[R`Totals: 50 men, 50 women; 50 chose A, 50 chose B; \(N=100\).`,R`Expected count if independent = row total × column total / N = 50 × 50 / 100 = 25 for every cell.`,R`Each cell contributes \((O-E)^2/E=(30-25)^2/25=1\) (or \((20-25)^2/25=1\)).`,R`\(\chi^2=1+1+1+1=4\).`,R`Degrees of freedom \(=(\text{rows}-1)(\text{cols}-1)=1\).`,R`\(P(\chi^2_1>4)=0.046\). Rule of thumb: expected counts should be at least 5 for the test to be reliable.`],
f:[R`\chi^2=\sum_{\text{cells}}\frac{(O-E)^2}{E}\qquad E_{ij}=\frac{R_i\,C_j}{N}\qquad df=(r-1)(c-1)`],
code:R`from scipy.stats import chi2_contingency
chi2, p, dof, expected = chi2_contingency([[30, 20], [20, 30]], correction=False)
print(chi2, p)   # 4.0 0.0455`,
viz(box,P){P.ctl(box,[{k:'a',l:'Men chose A',min:0,max:80,v:30},{k:'b',l:'Men chose B',min:0,max:80,v:20},{k:'c',l:'Women chose A',min:0,max:80,v:20},{k:'d',l:'Women chose B',min:0,max:80,v:30}],(v,[a,b],info)=>{
 const O=[v.a,v.b,v.c,v.d],N=P.sum(O)||1,R1=v.a+v.b,R2=v.c+v.d,C1=v.a+v.c,C2=v.b+v.d,E=[R1*C1/N,R1*C2/N,R2*C1/N,R2*C2/N],x2=P.sum(O.map((o,i)=>E[i]?(o-E[i])**2/E[i]:0)),p=1-P.chi2cdf(x2,1),lab=['Men·A','Men·B','Women·A','Women·B'],xs=P.ls(.01,12,300);
 P.plot(a,[P.B(lab,O,'observed',C.rose),P.B(lab,E,'expected if unrelated',C.dusk)],{barmode:'group'});
 P.plot(b,[P.L(xs,xs.map(x=>P.chi2pdf(x,1)),'χ² with 1 df',C.ink),P.L(xs.filter(x=>x>=x2),xs.filter(x=>x>=x2).map(x=>P.chi2pdf(x,1)),'p-value',C.rose,{fill:'tozeroy',line:{width:0}}),P.L([x2,x2],[0,1.2],'your χ²',C.sun,{line:{dash:'dash'}})],{yaxis:{range:[0,1.2],visible:false}});
 info.innerHTML=P.kv([['χ²',P.f(x2,3),1],['p-value',P.f(p,4),1],['related at 5%?',p<.05?'yes':'no']]);
},{n:2,h:300})}},

{id:'anova',m:'stats',t:'ANOVA',
why:R`Analysis of variance compares the means of three or more groups at once. It splits total variation into <b>between-group</b> variation (how far group means sit from each other) and <b>within-group</b> variation (noise inside groups). The ratio is \(F\). A large \(F\) says at least one group mean differs; follow-up tests say which.`,
ex:R`<p>Three fertilisers are tested on plants. Doing three separate t-tests inflates the chance of a false alarm to about 14%; one ANOVA keeps it at 5%.</p>`,
steps:[R`Growth (cm): A = 4, 5, 6 (mean 5); B = 6, 7, 8 (mean 7); C = 8, 9, 10 (mean 9). Grand mean = 7.`,R`Between groups: \(SS_B=3[(5-7)^2+(7-7)^2+(9-7)^2]=3\times8=24\), with \(k-1=2\) df, so \(MS_B=12\).`,R`Within groups: each group has squared deviations 1 + 0 + 1 = 2, so \(SS_W=6\), with \(N-k=6\) df, \(MS_W=1\).`,R`\(F=MS_B/MS_W=12\).`,R`\(P(F_{2,6}>12)\approx0.008\). The fertilisers differ.`,R`A post-hoc test (Tukey HSD) then shows which pairs differ.`],
f:[R`F=\frac{SS_B/(k-1)}{SS_W/(N-k)}\qquad SS_B=\sum_j n_j(\bar x_j-\bar x)^2\qquad SS_W=\sum_j\sum_i(x_{ij}-\bar x_j)^2`],
code:R`from scipy.stats import f_oneway
print(f_oneway([4, 5, 6], [6, 7, 8], [8, 9, 10]))   # F=12.0, p=0.008`,
viz(box,P){const r=P.rng(8),z=[0,1,2].map(()=>P.range(15).map(()=>P.randn(r)));P.ctl(box,[{k:'g',l:'Gap between group means',min:0,max:5,step:.1,v:2},{k:'s',l:'Noise within groups',min:.3,max:5,step:.1,v:1.5}],(v,el,info)=>{
 const G=z.map((zs,j)=>zs.map(e=>7+(j-1)*v.g+v.s*e)),all=G.flat(),gm=P.mean(all),ssb=P.sum(G.map(g=>g.length*(P.mean(g)-gm)**2)),ssw=P.sum(G.map(g=>{const m=P.mean(g);return P.sum(g.map(x=>(x-m)**2))})),F=(ssb/2)/(ssw/42),p=1-P.fcdf(F,2,42);
 P.plot(el,G.map((g,j)=>({type:'box',y:g,name:'Fertiliser '+'ABC'[j],boxpoints:'all',jitter:.4,pointpos:0,marker:{color:PAL[j],size:6},line:{color:PAL[j]},fillcolor:'rgba(0,0,0,0)'})),{showlegend:false,yaxis:{title:'growth (cm)'}});
 info.innerHTML=P.kv([['F',P.f(F,2),1],['p-value',p<1e-4?'< 0.0001':P.f(p,4),1],['between-group MS',P.f(ssb/2,2)],['within-group MS',P.f(ssw/42,2)]]);
},{h:320})}},

{id:'maximum-likelihood',m:'stats',t:'Maximum likelihood estimation',
why:R`Given data and a model with unknown parameters, MLE picks the parameter values that make the observed data most probable. Most ML training is MLE in disguise: minimising mean squared error is MLE under normal noise, and minimising cross-entropy is MLE for classification.`,
ex:R`<p>You flip a coin 10 times and get 7 heads. Which bias \(p\) best explains that? \(p=0.5\) gives the data probability 0.00098; \(p=0.7\) gives 0.00222, more than twice as likely. No other value beats 0.7.</p>`,
steps:[R`Likelihood of one particular sequence with 7 heads and 3 tails: \(L(p)=p^7(1-p)^3\).`,R`Take logs (easier, same maximum): \(\ell(p)=7\ln p+3\ln(1-p)\).`,R`Differentiate and set to zero: \(7/p-3/(1-p)=0\).`,R`Solve: \(7(1-p)=3p\Rightarrow p=0.7\).`,R`Check: \(L(0.7)=0.7^7\times0.3^3=0.00222\), \(L(0.5)=0.5^{10}=0.00098\).`],
f:[R`\hat\theta=\arg\max_\theta\prod_i p(x_i\mid\theta)=\arg\max_\theta\sum_i\log p(x_i\mid\theta)`],
code:R`import numpy as np
from scipy.optimize import minimize_scalar
nll = lambda p: -(7*np.log(p) + 3*np.log(1-p))
print(minimize_scalar(nll, bounds=(0.01, 0.99), method='bounded').x)   # 0.7`,
viz(box,P){P.ctl(box,[{k:'n',l:'Flips n',min:1,max:100,v:10},{k:'k',l:'Heads k',min:0,max:100,v:7},{k:'p',l:'Try a value of p',min:.01,max:.99,step:.01,v:.5}],(v,[a,b],info)=>{
 const k=Math.min(v.k,v.n),xs=P.ls(.005,.995,300),ll=p=>k*Math.log(p)+(v.n-k)*Math.log(1-p),mle=Math.min(.995,Math.max(.005,k/v.n)),mx=ll(mle);
 P.plot(a,[P.L(xs,xs.map(p=>Math.exp(ll(p)-mx)),'likelihood (scaled)',C.rose),P.S([v.p],[Math.exp(ll(v.p)-mx)],'your p',C.sun,{marker:{size:12}}),P.L([k/v.n,k/v.n],[0,1],'MLE',C.teal,{line:{dash:'dash'}})],{xaxis:{title:'p'},title:{text:'likelihood',font:{size:13}}});
 P.plot(b,[P.L(xs,xs.map(ll),'log-likelihood',C.dusk),P.S([v.p],[ll(v.p)],'',C.sun,{marker:{size:12}})],{xaxis:{title:'p'},showlegend:false,yaxis:{range:[mx-20,mx+2]},title:{text:'log-likelihood',font:{size:13}}});
 info.innerHTML=P.kv([['MLE  k / n',P.f(k/v.n,3),1],['L(your p) ÷ L(MLE)',P.f(Math.exp(ll(v.p)-mx),4)]]);
},{n:2,h:300})}},

{id:'bayesian-inference',m:'stats',t:'Bayesian inference',
why:R`Bayesian inference treats an unknown parameter as uncertain and describes it with a probability distribution. Start with a <b>prior</b> (what you believed before), multiply by the <b>likelihood</b> of the data, and get the <b>posterior</b> (what you believe now). With little data the prior matters; with lots of data the data wins.`,
ex:R`<p>A new restaurant has 3 good reviews out of 4. Raw rate: 75%. But most restaurants are good about 60% of the time, so with a Beta(6, 4) prior your updated estimate is 9/14 ≈ 64%. After 300 good reviews out of 400, the prior hardly matters: about 75%.</p>`,
steps:[R`Prior on the good-review rate \(\theta\): Beta(6, 4), mean 0.6. It acts like 6 good and 4 bad imaginary reviews.`,R`Data: 3 good, 1 bad. Likelihood \(\propto\theta^3(1-\theta)^1\).`,R`Posterior \(\propto\) prior × likelihood = Beta(6 + 3, 4 + 1) = Beta(9, 5).`,R`Posterior mean = 9 / (9 + 5) = 0.643.`,R`A 95% credible interval says "θ is in this range with 95% probability", which is what people usually wish a confidence interval meant.`],
f:[R`p(\theta\mid D)=\frac{p(D\mid\theta)\,p(\theta)}{p(D)}\qquad \text{Beta}(a,b)\ \xrightarrow{\ k\text{ successes},\ m\text{ failures}\ }\ \text{Beta}(a+k,\ b+m)`],
code:R`from scipy.stats import beta
post = beta(6 + 3, 4 + 1)
print(post.mean(), post.interval(0.95))   # 0.643 (0.39, 0.86)`,
viz(box,P){P.ctl(box,[{k:'a',l:'Prior a (imaginary good)',min:1,max:30,v:6},{k:'b',l:'Prior b (imaginary bad)',min:1,max:30,v:4},{k:'k',l:'Good reviews seen',min:0,max:100,v:3},{k:'m',l:'Bad reviews seen',min:0,max:100,v:1}],(v,el,info)=>{
 const xs=P.ls(.002,.998,400),A=v.a+v.k,B=v.b+v.m,lik=xs.map(t=>Math.exp(v.k*Math.log(t)+v.m*Math.log(1-t))),lm=Math.max(...lik),post=xs.map(t=>P.betapdf(t,A,B)),pm=Math.max(...post);
 let c=0;const cdf=post.map(y=>c+=y*(xs[1]-xs[0])),lo=xs[cdf.findIndex(y=>y>=.025)],hi=xs[cdf.findIndex(y=>y>=.975)];
 P.plot(el,[P.L(xs,xs.map(t=>P.betapdf(t,v.a,v.b)),'prior',C.dusk,{line:{dash:'dot'}}),P.L(xs,lik.map(y=>y/lm*pm),'likelihood (scaled)',C.teal,{line:{dash:'dash'}}),P.L(xs,post,'posterior',C.rose,{line:{width:3}})],{xaxis:{title:'θ (good-review rate)'},yaxis:{visible:false}});
 info.innerHTML=P.kv([['posterior mean',P.f(A/(A+B),3),1],['95% credible interval',P.f(lo,2)+' – '+P.f(hi,2)],['raw rate',v.k+v.m?P.f(v.k/(v.k+v.m),3):'—']]);
})}},

{id:'bootstrap',m:'stats',t:'Bootstrap',
why:R`How uncertain is a median, a 90th percentile or a ratio? Often there is no neat formula. The bootstrap treats your sample as a stand-in for the population: draw many new samples <i>with replacement</i> from it, recompute the statistic each time, and the spread of those results is your uncertainty.`,
ex:R`<p>You have prices of 30 houses sold this month and want a range for the median price. Resample the 30 prices 2,000 times, take the median each time, and read off the middle 95% of those medians.</p>`,
steps:[R`Original sample: 30 house prices. Compute its median.`,R`Resample: pick 30 prices at random <i>with replacement</i> (some appear twice, some not at all).`,R`Compute the median of this resample.`,R`Repeat 2,000 times to get 2,000 medians.`,R`The 2.5th and 97.5th percentiles of those medians form a 95% percentile confidence interval.`],
f:[R`\hat\theta^{*}_b=s\big(x^{*}_b\big),\ \ b=1..B\qquad \text{CI}=\big[q_{0.025}(\hat\theta^{*}),\ q_{0.975}(\hat\theta^{*})\big]`],
code:R`import numpy as np
from scipy.stats import bootstrap
prices = np.random.lognormal(4, 0.5, 30)
res = bootstrap((prices,), np.median, n_resamples=2000)
print(res.confidence_interval)`,
viz(box,P){const r0=P.rng(13),data=P.range(30).map(()=>Math.exp(4+.5*P.randn(r0)));let seed=1;
P.ctl(box,[{k:'st',l:'Statistic',opt:[['median','Median'],['mean','Mean'],['p90','90th percentile']]},{k:'B',l:'Resamples B',min:50,max:5000,step:50,v:2000},{btn:'Resample again',k:'re'}],(v,el,info,ev)=>{
 if(ev==='re')seed++;const r=P.rng(seed),fn={median:a=>P.q(a,.5),mean:P.mean,p90:a=>P.q(a,.9)}[v.st],bs=P.range(v.B).map(()=>fn(P.range(30).map(()=>data[Math.floor(r()*30)]))),lo=P.q(bs,.025),hi=P.q(bs,.975),est=fn(data);
 P.plot(el,[{type:'histogram',x:bs,nbinsx:50,marker:{color:C.dusk},name:'bootstrap'},P.L([lo,lo],[0,1],'2.5%',C.rose,{yaxis:'y2',line:{dash:'dash'}}),P.L([hi,hi],[0,1],'97.5%',C.rose,{yaxis:'y2',line:{dash:'dash'}}),P.L([est,est],[0,1],'original estimate',C.teal,{yaxis:'y2'})],{showlegend:false,yaxis2:{overlaying:'y',range:[0,1],visible:false},xaxis:{title:'price (₹ lakh)'}});
 info.innerHTML=P.kv([['estimate',P.f(est,1)],['95% interval',P.f(lo,1)+' – '+P.f(hi,1),1],['bootstrap SE',P.f(P.sd(bs),2)]]);
})}},

{id:'ab-testing',m:'stats',t:'A/B testing',
why:R`An A/B test is a randomised experiment: split visitors at random between version A (control) and B (change), then compare an outcome such as conversion rate. Randomisation makes the groups alike in every other way, so a difference can be credited to the change. Fix the sample size in advance and do not stop the moment p dips below 0.05.`,
ex:R`<p>A shop tests a new checkout button. A: 200 purchases from 5,000 visitors (4.0%). B: 250 from 5,000 (5.0%). The lift is 25%, \(z=2.41\), \(p=0.016\). Ship B.</p>`,
steps:[R`Rates: \(\hat p_A=0.040\), \(\hat p_B=0.050\). Difference = 0.010.`,R`Pooled rate under \(H_0\): \(450/10{,}000=0.045\).`,R`Standard error: \(\sqrt{0.045\times0.955\times(1/5000+1/5000)}=0.00415\).`,R`\(z=0.010/0.00415=2.41\). Two-sided \(p=0.016\).`,R`Plan sample size before starting: detecting 4% → 5% with 80% power at \(\alpha=0.05\) needs about 6,700 visitors per arm.`,R`Pitfalls: peeking and stopping early, testing many metrics at once, and novelty effects that fade after a week.`],
f:[R`z=\frac{\hat p_B-\hat p_A}{\sqrt{\hat p(1-\hat p)\left(\frac1{n_A}+\frac1{n_B}\right)}}\qquad \hat p=\frac{x_A+x_B}{n_A+n_B}`],
code:R`from statsmodels.stats.proportion import proportions_ztest
z, p = proportions_ztest([250, 200], [5000, 5000])
print(z, p)   # 2.41 0.016`,
note:'Each curve shows where that version’s true conversion rate plausibly lies. The more they overlap, the less sure you can be that B is better.',
viz(box,P){P.ctl(box,[{k:'n',l:'Visitors per version',min:100,max:20000,step:100,v:5000},{k:'a',l:'A conversion %',min:1,max:10,step:.1,v:4},{k:'b',l:'B conversion %',min:1,max:10,step:.1,v:5}],(v,el,info)=>{
 const pa=v.a/100,pb=v.b/100,sa=Math.sqrt(pa*(1-pa)/v.n),sb=Math.sqrt(pb*(1-pb)/v.n),pp=(pa+pb)/2,z=(pb-pa)/Math.sqrt(pp*(1-pp)*2/v.n),p=2*(1-P.ncdf(Math.abs(z))),lo=Math.min(pa-4*sa,pb-4*sb),hi=Math.max(pa+4*sa,pb+4*sb),xs=P.ls(lo,hi,300);
 P.plot(el,[P.L(xs.map(x=>x*100),xs.map(x=>P.npdf(x,pa,sa)),'A (control)',C.teal,{fill:'tozeroy',fillcolor:'rgba(111,214,196,.2)'}),P.L(xs.map(x=>x*100),xs.map(x=>P.npdf(x,pb,sb)),'B (new)',C.rose,{fill:'tozeroy',fillcolor:'rgba(255,143,163,.2)'})],{xaxis:{title:'conversion rate %'},yaxis:{visible:false}});
 info.innerHTML=P.kv([['lift',P.f(100*(pb-pa)/pa,1)+'%'],['z',P.f(z)],['p-value',p<1e-4?'< 0.0001':P.f(p,4),1],['decision',p<.05?(pb>pa?'ship B':'keep A'):'keep testing or stop: no clear winner']]);
})}}
);
}
