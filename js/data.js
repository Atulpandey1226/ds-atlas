{
P.solve=(A,b)=>{const n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];const d=M[c][c]||1e-12;for(let r=0;r<n;r++){if(r===c)continue;const f=M[r][c]/d;for(let k=c;k<=n;k++)M[r][k]-=f*M[c][k]}}return M.map((r,i)=>r[n]/(r[i]||1e-12))};
P.lstsq=(X,y,lam=0)=>{const p=X[0].length,A=P.range(p).map(i=>P.range(p).map(j=>P.sum(X.map(r=>r[i]*r[j]))+(i===j&&i>0?lam:0))),b=P.range(p).map(i=>P.sum(X.map((r,k)=>r[i]*y[k])));return P.solve(A,b)};
P.polyfit=(x,y,d,lam=1e-9)=>P.lstsq(x.map(t=>P.range(d+1).map(k=>t**k)),y,lam);
P.polyval=(w,t)=>w.reduce((s,c,k)=>s+c*t**k,0);

T.push(
{id:'eda',m:'data',t:'Exploratory data analysis',
why:R`Before building any model, look at the data. EDA means checking the size and types of columns, the distribution of each variable, how variables relate, and anything odd: missing values, impossible numbers, duplicates. Ten minutes of plots saves days of debugging a model trained on garbage.`,
ex:R`<p>A used-car dataset. A scatter matrix shows price falls with age, kilometres rise with age (so the two overlap in what they tell you), and one car is listed at ₹1, a typing error to fix before modelling.</p>`,
steps:[R`Shape and types: <code>df.shape</code>, <code>df.info()</code>. How many rows, which columns are numbers, text, dates?`,R`Summaries: <code>df.describe()</code> for min, max, mean and quartiles. Impossible values (negative age, price 1) jump out.`,R`One variable at a time: histograms and box plots for shape, skew and outliers.`,R`Two at a time: scatter plots and a correlation heatmap. Which features move with the target? Which move with each other?`,R`Groups: compare the target across categories (price by fuel type).`,R`Write down questions and cleaning tasks. They become your preprocessing plan.`],
code:R`import pandas as pd, seaborn as sns
df = pd.read_csv("cars.csv")
df.info(); print(df.describe())
sns.pairplot(df, hue="fuel")
sns.heatmap(df.corr(numeric_only=True), annot=True)`,
note:'Sample data: 150 made-up used cars.',
viz(box,P){const r=P.rng(17),n=150,age=[],km=[],price=[],fuel=[];for(let i=0;i<n;i++){const a=r()*14+.5,k=Math.max(2,a*11+8*P.randn(r)),f=r()<.4;age.push(+a.toFixed(1));km.push(+k.toFixed(0));fuel.push(f?1:0);price.push(+Math.max(.8,(f?9.5:8)*Math.exp(-.09*a)-.008*k+.5*P.randn(r)).toFixed(2))}
const cols={age,km,price},names={age:'age (years)',km:'km (thousand)',price:'price (₹ lakh)'};
P.ctl(box,[{k:'view',l:'View',opt:[['splom','Scatter matrix'],['corr','Correlation heatmap'],['hist','Histogram of price']]}],(v,el,info)=>{
 if(v.view==='splom')P.plot(el,[{type:'splom',dimensions:Object.keys(cols).map(k=>({label:names[k],values:cols[k]})),marker:{color:fuel.map(f=>f?C.rose:C.teal),size:5,opacity:.75},diagonal:{visible:false},showupperhalf:false}],{margin:{l:60,r:10,t:10,b:50},showlegend:false});
 else if(v.view==='corr'){const ks=Object.keys(cols),cr=(a,b)=>{const ma=P.mean(a),mb=P.mean(b);return P.sum(a.map((x,i)=>(x-ma)*(b[i]-mb)))/Math.sqrt(P.sum(a.map(x=>(x-ma)**2))*P.sum(b.map(y=>(y-mb)**2)))},z=ks.map(a=>ks.map(b=>cr(cols[a],cols[b])));
  P.plot(el,[{type:'heatmap',z,x:ks.map(k=>names[k]),y:ks.map(k=>names[k]),colorscale:CS2,zmin:-1,zmax:1,text:z.map(r=>r.map(x=>x.toFixed(2))),texttemplate:'%{text}',textfont:{size:16,color:'#fff'}}],{margin:{l:100,b:60,t:10,r:10}})}
 else P.plot(el,[{type:'histogram',x:price,nbinsx:30,marker:{color:C.rose}}],{xaxis:{title:'price (₹ lakh)'},showlegend:false});
 info.innerHTML=P.kv([['rows',n],['petrol (teal)',n-P.sum(fuel)],['diesel (rose)',P.sum(fuel)],['median price',P.f(P.q(price,.5),2)]]);
},{h:440})}},

{id:'missing-values',m:'data',t:'Missing values and imputation',
why:R`Real data has holes: sensors drop out, people skip survey questions. First ask <i>why</i> values are missing. If it is random, simple filling is fine. If missingness depends on the value itself (rich people skip the income question), any fill will be biased. Options: drop rows, fill with mean or median, carry the last value forward, interpolate, or predict the gap from other columns. Adding a "was missing" flag often helps models.`,
ex:R`<p>A greenhouse thermometer loses Wi-Fi and misses a few hours. Filling with the overall mean puts a midday temperature in the night; interpolating between neighbours follows the real curve much better.</p>`,
steps:[R`Series: 22, 23, ?, 25, ?, ?, 28.`,R`Mean fill: mean of observed values = (22 + 23 + 25 + 28) / 4 = 24.5 → 22, 23, 24.5, 25, 24.5, 24.5, 28.`,R`Forward fill: repeat the last seen value → 22, 23, 23, 25, 25, 25, 28.`,R`Linear interpolation: straight line between neighbours → 22, 23, 24, 25, 26, 27, 28.`,R`For time series, interpolation or forward fill respects order. For tables, median or model-based (KNN, iterative) imputation is common.`,R`Fit the imputer on training data only, then apply it to the test data.`],
code:R`import pandas as pd
s = pd.Series([22, 23, None, 25, None, None, 28])
print(s.fillna(s.mean()).tolist())
print(s.ffill().tolist())
print(s.interpolate().tolist())`,
note:'Faint line: the truth. Dots: what the sensor recorded. Rose dots: filled-in values. Lower error is better.',
viz(box,P){const r=P.rng(3),N=80,tru=P.range(N).map(i=>22+5*Math.sin(i/6)+.6*P.randn(r)),u=P.range(N).map(()=>r());
P.ctl(box,[{k:'pm',l:'% missing',min:0,max:70,step:5,v:30},{k:'m',l:'Fill method',opt:[['mean','Mean'],['median','Median'],['ffill','Forward fill'],['interp','Linear interpolation']]}],(v,el,info)=>{
 const obs=tru.map((t,i)=>u[i]<v.pm/100&&i>0&&i<N-1?null:t),seen=obs.filter(x=>x!==null),mn=P.mean(seen),md=P.q(seen,.5),fill=obs.slice();
 for(let i=0;i<N;i++)if(obs[i]===null){if(v.m==='mean')fill[i]=mn;else if(v.m==='median')fill[i]=md;else if(v.m==='ffill')fill[i]=fill[i-1];else{let a=i-1,b=i+1;while(obs[b]===null)b++;fill[i]=obs[a]+(obs[b]-obs[a])*(i-a)/(b-a)}}
 const miss=P.range(N).filter(i=>obs[i]===null),err=miss.length?Math.sqrt(P.mean(miss.map(i=>(fill[i]-tru[i])**2))):0,x=P.range(N);
 P.plot(el,[P.L(x,tru,'truth',C.dusk,{line:{width:1.5}}),P.S(x,obs,'recorded',C.teal,{marker:{size:6}}),P.S(miss,miss.map(i=>fill[i]),'filled',C.rose,{marker:{size:8}})],{xaxis:{title:'hour'},yaxis:{title:'°C'}});
 info.innerHTML=P.kv([['missing values',miss.length],['error of filled values (RMSE)',P.f(err,2)+' °C',1]]);
})}},

{id:'outliers',m:'data',t:'Outlier detection',
why:R`Outliers are points far from the rest. Some are errors (a typo), some are the most interesting rows you have (fraud, a machine about to fail). Common detectors: the z-score rule \(|z|>3\), the IQR rule, and the robust z-score based on the median and MAD. Extreme outliers inflate the mean and SD, so the plain z-score can hide them; robust methods do not have that problem.`,
ex:R`<p>A hospital record says a body temperature of 986 °F: a slipped decimal point for 98.6. Left in, it would wreck the average. But a transaction 50 times larger than a customer's usual spend might be fraud: you want to flag it, not delete it.</p>`,
steps:[R`Values: 10, 12, 11, 13, 12, 95. Mean = 25.5, SD ≈ 31.1.`,R`z of 95 = (95 − 25.5) / 31.1 ≈ 2.24. Below 3, so the z-score rule misses it: the outlier inflated the SD and hid itself (masking).`,R`Median = 12. Absolute deviations from it: 2, 0, 1, 1, 0, 83. Their median (MAD) = 1.`,R`Robust z = 0.6745 × (95 − 12) / 1 ≈ 56. Clearly an outlier.`,R`Then decide: fix it if it is an error, cap it (winsorise), model it separately, or keep it if it is real.`],
f:[R`z=\frac{x-\bar x}{s}\qquad z_{\text{robust}}=\frac{0.6745\,(x-\text{median})}{\text{MAD}}\qquad \text{MAD}=\text{median}\,|x_i-\text{median}|`],
code:R`import numpy as np
x = np.array([10, 12, 11, 13, 12, 95])
med = np.median(x); mad = np.median(np.abs(x - med))
print(0.6745 * (x - med) / mad)   # last value ~56`,
viz(box,P){const r=P.rng(6),base=P.range(60).map(()=>50+5*P.randn(r));P.ctl(box,[{k:'k',l:'Number of extreme values',min:0,max:12,v:4},{k:'m',l:'Method',opt:[['z','z-score'],['iqr','IQR rule'],['rob','Robust z (median, MAD)']]},{k:'t',l:'Threshold',min:1.5,max:4,step:.1,v:3}],(v,el,info)=>{
 const x=[...base,...P.range(v.k).map(i=>90+i*6)],m=P.mean(x),s=P.sd(x),md=P.q(x,.5),mad=P.q(x.map(a=>Math.abs(a-md)),.5),q1=P.q(x,.25),q3=P.q(x,.75),iq=q3-q1;
 const fl=x.map(a=>v.m==='z'?Math.abs(a-m)/s>v.t:v.m==='rob'?.6745*Math.abs(a-md)/mad>v.t:(a<q1-v.t/2*iq||a>q3+v.t/2*iq));
 P.plot(el,[P.S(x,x.map((_,i)=>((i*37)%17)/17-.5),'',fl.map(f=>f?C.rose:C.teal),{marker:{size:10}})],{yaxis:{visible:false,range:[-1,1]},xaxis:{title:'value'},showlegend:false});
 info.innerHTML=P.kv([['flagged',P.sum(fl),1],['true extremes',v.k],['mean / SD',P.f(m,1)+' / '+P.f(s,1)],['median / MAD',P.f(md,1)+' / '+P.f(mad,1)]]);
},{h:240})}},

{id:'feature-scaling',m:'data',t:'Feature scaling',
why:R`Features come in different units: income in rupees (tens of thousands), age in years (tens). Models that use distances (KNN, K-means, SVM) or gradient descent are dominated by the biggest numbers. <b>Standardisation</b> rescales to mean 0, SD 1; <b>min-max</b> squeezes to [0, 1]; <b>robust scaling</b> uses median and IQR to resist outliers. Fit the scaler on training data only.`,
ex:R`<p>Two customers: aged 25 and 65 with incomes ₹50,000 and ₹51,000. Unscaled, their distance is about 1,000, almost all from income; the 40-year age gap barely counts. After scaling, both features get a fair vote.</p>`,
steps:[R`Ages 20, 30, 40. Mean = 30, SD (population) = 8.16.`,R`Standardise: \((20-30)/8.16=-1.22\), then 0, then 1.22.`,R`Min-max: \((x-20)/(40-20)\) → 0, 0.5, 1.`,R`Apply the training set's mean and SD to the test set, never the test set's own. Otherwise information leaks from test to train.`,R`Tree models (decision trees, random forests, boosting) split on thresholds and do not need scaling.`],
f:[R`z=\frac{x-\mu}{\sigma}\qquad x'=\frac{x-\min}{\max-\min}\qquad x'=\frac{x-\text{median}}{\text{IQR}}`],
code:R`from sklearn.preprocessing import StandardScaler
sc = StandardScaler().fit(X_train)
X_train_s, X_test_s = sc.transform(X_train), sc.transform(X_test)`,
note:'Both panels use equal axis scales, so distances look the way a model sees them.',
viz(box,P){const r=P.rng(12),age=P.range(80).map(()=>25+40*r()),inc=age.map(a=>30000+600*a+12000*P.randn(r));
P.ctl(box,[{k:'m',l:'Scaling',opt:[['std','Standardise (z-score)'],['mm','Min-max to [0, 1]'],['rob','Robust (median, IQR)']]}],(v,[a,b],info)=>{
 const sc=x=>{if(v.m==='std'){const m=P.mean(x),s=P.sd(x);return x.map(t=>(t-m)/s)}if(v.m==='mm'){const lo=Math.min(...x),hi=Math.max(...x);return x.map(t=>(t-lo)/(hi-lo))}const md=P.q(x,.5),iq=P.q(x,.75)-P.q(x,.25);return x.map(t=>(t-md)/iq)};
 const sa=sc(age),si=sc(inc);
 P.plot(a,[P.S(age,inc,'',C.teal,{marker:{size:6}})],{showlegend:false,xaxis:{title:'age',scaleanchor:'y'},yaxis:{title:'income (₹)'},title:{text:'raw: age is invisible',font:{size:13}}});
 P.plot(b,[P.S(sa,si,'',C.rose,{marker:{size:6}})],{showlegend:false,xaxis:{title:'age (scaled)',scaleanchor:'y'},yaxis:{title:'income (scaled)'},title:{text:'scaled: both count',font:{size:13}}});
 info.innerHTML=P.kv([['scaled age: mean / SD',P.f(P.mean(sa))+' / '+P.f(P.sd(sa))],['scaled income: mean / SD',P.f(P.mean(si))+' / '+P.f(P.sd(si)),1]]);
},{n:2,h:330})}},

{id:'encoding',m:'data',t:'Encoding categorical variables',
why:R`Models need numbers, but much data is categories: city, colour, plan type. <b>Ordinal encoding</b> (0, 1, 2) suits ordered categories like small < medium < large. <b>One-hot encoding</b> gives each category its own 0/1 column and suits unordered ones. <b>Target encoding</b> replaces a category with the average target for it, handy when there are thousands of categories, but must be computed out-of-fold to avoid leakage.`,
ex:R`<p>Encoding Delhi = 0, Mumbai = 1, Pune = 2 tells a linear model that Pune is "twice" Mumbai, which is nonsense. One-hot columns <code>is_Delhi</code>, <code>is_Mumbai</code>, <code>is_Pune</code> avoid inventing an order.</p>`,
steps:[R`Column city: Delhi, Mumbai, Pune, Delhi.`,R`One-hot: Delhi → (1, 0, 0), Mumbai → (0, 1, 0), Pune → (0, 0, 1).`,R`For linear models drop one column (the baseline) to avoid perfectly redundant columns: the "dummy variable trap".`,R`Target encoding with smoothing: \(\frac{n_c\,\bar y_c+m\,\bar y}{n_c+m}\). Delhi has 3 rows with mean price 55; overall mean 56.9; with \(m=2\): \((3\times55+2\times56.9)/5=55.75\).`,R`Smoothing pulls rare categories toward the overall mean so one lucky row does not dominate.`],
f:[R`\text{TE}(c)=\frac{n_c\,\bar y_c+m\,\bar y}{n_c+m}`],
code:R`import pandas as pd
df = pd.DataFrame({"city": ["Delhi", "Mumbai", "Pune", "Delhi"]})
print(pd.get_dummies(df, columns=["city"], drop_first=True))`,
viz(box,P){const city=['Delhi','Mumbai','Pune','Delhi','Pune','Mumbai','Delhi','Chennai'],price=[50,80,40,55,45,90,60,35],cats=['Chennai','Delhi','Mumbai','Pune'],gm=P.mean(price),rows=city.map((c,i)=>`row ${i+1}: ${c}, ₹${price[i]}L`);
P.ctl(box,[{k:'m',l:'Encoding',opt:[['oh','One-hot'],['ord','Label (0, 1, 2 …)'],['te','Target encoding (m = 2)']]}],(v,el,info)=>{
 let z,x;if(v.m==='oh'){x=cats;z=city.map(c=>cats.map(k=>+(c===k)))}else if(v.m==='ord'){x=['city code'];z=city.map(c=>[cats.indexOf(c)])}else{x=['city (target encoded)'];z=city.map(c=>{const ys=price.filter((_,i)=>city[i]===c);return[+((ys.length*P.mean(ys)+2*gm)/(ys.length+2)).toFixed(2)]})}
 P.plot(el,[{type:'heatmap',z,x,y:rows,colorscale:CS,showscale:false,text:z.map(r=>r.map(String)),texttemplate:'%{text}',textfont:{size:15,color:'#fff'},xgap:3,ygap:3}],{yaxis:{autorange:'reversed'},margin:{l:150,r:10,t:10,b:40}});
 info.innerHTML=P.kv([['columns created',x.length,1],['overall mean price',P.f(gm,2)]]);
},{h:380})}},

{id:'feature-engineering',m:'data',t:'Feature engineering',
why:R`Feature engineering means creating new input columns that make the pattern easier to learn: ratios, logs, differences, counts, date parts, interactions, polynomial terms. A good feature can turn a problem no straight line can solve into one a simple model nails. It is also the idea behind the kernel trick in SVMs.`,
ex:R`<p>Predicting house prices: "price per square metre" and "age = sale year − build year" beat raw columns. Fraud detection: "this amount ÷ the customer's usual amount" beats the raw amount.</p>`,
steps:[R`Data: class A inside a circle of radius 1, class B in a ring around it. No straight line in 2D can separate them.`,R`Engineer a feature: \(z=x^2+y^2\), the squared distance from the centre.`,R`Plot in 3D with \(z\) as the height. Inner points sit low (z < 1), ring points sit high (z > 1.5).`,R`Now a flat plane, \(z=1.2\), separates them perfectly: a linear model works.`,R`Projected back down to 2D, that flat plane is a circle. A linear model on engineered features draws curved boundaries in the original space.`],
code:R`import numpy as np
from sklearn.linear_model import LogisticRegression
X2 = np.c_[X, (X**2).sum(axis=1)]   # add z = x^2 + y^2
print(LogisticRegression().fit(X2, y).score(X2, y))   # ~1.0`,
note:'Slide the lift up to raise each point by x² + y². The yellow plane is the linear boundary in the new space.',
viz(box,P){const r=P.rng(4),x=[],y=[],c=[];for(let i=0;i<220;i++){const k=i%2,rad=k?1.5+.5*r():.9*r(),a=2*Math.PI*r();x.push(rad*Math.cos(a));y.push(rad*Math.sin(a));c.push(k)}
P.ctl(box,[{k:'l',l:'Lift (0 = flat 2D, 1 = full z = x² + y²)',min:0,max:1,step:.05,v:1}],(v,el,info)=>{
 const z=x.map((a,i)=>v.l*(a*a+y[i]*y[i])),g=P.ls(-2,2,2);
 P.plot(el,[{type:'scatter3d',mode:'markers',x,y,z,marker:{size:4,color:c.map(k=>k?C.rose:C.teal)}},{type:'surface',x:g,y:g,z:[[1.2*v.l,1.2*v.l],[1.2*v.l,1.2*v.l]],showscale:false,opacity:.35,colorscale:[[0,C.sun],[1,C.sun]]}],{showlegend:false,scene:{zaxis:{range:[0,4.2],title:'x² + y²'},camera:{eye:{x:1.6,y:1.4,z:.7}}}});
 info.innerHTML=P.kv([['separable by a flat plane?',v.l>.6?'yes':'not yet',1]]);
},{h:430})}},

{id:'train-test-cv',m:'data',t:'Train/test split and cross-validation',
why:R`A model must be judged on data it has never seen, or you only measure memory. Split off a <b>test set</b> and touch it once, at the end. To compare models or tune settings, use <b>k-fold cross-validation</b> on the training data: split it into k folds, train on k − 1 and validate on the remaining one, rotate, and average. For time series, always validate on the future, never the past.`,
ex:R`<p>A student who sees the exam paper in advance scores 100% and has learned nothing. Leakage is the data version: a feature that secretly contains the answer, such as "refund issued" when predicting fraud, or scaling with statistics from the whole dataset.</p>`,
steps:[R`1,000 rows → 800 train, 200 test (stratified, so class ratios match).`,R`5-fold CV on the 800: five folds of 160.`,R`Round 1: train on folds 2–5 (640 rows), validate on fold 1 (160). Rounds 2–5 rotate.`,R`Average the 5 validation scores, and look at their spread too: a large spread means an unstable model.`,R`Pick the best model or settings, retrain on all 800, then score once on the 200 test rows.`],
code:R`from sklearn.model_selection import train_test_split, cross_val_score, TimeSeriesSplit
from sklearn.linear_model import LinearRegression
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=0)
print(cross_val_score(LinearRegression(), X_tr, y_tr, cv=5).mean())`,
note:'Left: each row is one round, each cell a chunk of data. Right: the R² that a straight-line model actually scored on each validation fold of a synthetic dataset.',
viz(box,P){const r=P.rng(2),N=200,X=P.range(N).map(()=>r()*10),Y=X.map(x=>2*x+1+4*P.randn(r));
P.ctl(box,[{k:'k',l:'Folds k',min:2,max:10,v:5},{k:'t',l:'Test set %',min:10,max:40,step:5,v:20},{k:'s',l:'Scheme',opt:[['kf','k-fold'],['ts','Time series (expanding window)']]}],(v,[a,b],info)=>{
 const B=20,nt=Math.round(B*v.t/100),nb=B-nt,fs=Math.max(1,Math.floor(nb/v.k)),z=[],sc=[];
 for(let f=0;f<v.k;f++){const row=[];for(let c=0;c<B;c++){let s;if(c>=nb)s=3;else{const fold=Math.min(Math.floor(c/fs),v.k-1);if(v.s==='kf')s=fold===f?2:1;else s=fold===f?2:fold<f?1:0}row.push(s)}z.push(row);
  const idx=s=>P.range(N).filter(i=>row[Math.floor(i/(N/B))]===s),tr=idx(1),va=idx(2);
  if(tr.length>1&&va.length){const w=P.lstsq(tr.map(i=>[1,X[i]]),tr.map(i=>Y[i])),pr=va.map(i=>w[0]+w[1]*X[i]),yv=va.map(i=>Y[i]),m=P.mean(yv);sc.push(1-P.sum(pr.map((p,j)=>(p-yv[j])**2))/P.sum(yv.map(y=>(y-m)**2)))}else sc.push(null)}
 P.plot(a,[{type:'heatmap',z,colorscale:[[0,'#23152a'],[.33,'#23152a'],[.34,C.dusk],[.66,C.dusk],[.67,C.rose],[1,C.sun]],zmin:0,zmax:3,showscale:false,xgap:2,ygap:4,y:P.range(v.k).map(i=>'round '+(i+1)),hoverinfo:'skip'}],{yaxis:{autorange:'reversed'},xaxis:{title:'data chunks (dusk = train, rose = validate, yellow = test)',showticklabels:false},margin:{l:70,r:10,t:10,b:40}});
 const ok=sc.filter(s=>s!==null);
 P.plot(b,[P.B(P.range(v.k).map(i=>'round '+(i+1)),sc,'',C.teal)],{yaxis:{title:'validation R²',range:[0,1]},showlegend:false});
 info.innerHTML=P.kv([['mean CV R²',P.f(P.mean(ok),3),1],['spread (SD)',P.f(P.sd(ok),3)],['rows held out for test',Math.round(N*nt/B)]]);
},{n:2,h:300})}},

{id:'bias-variance',m:'data',t:'Overfitting, underfitting and bias–variance',
why:R`A model that is too simple misses the pattern: <b>underfitting</b>, high bias. A model that is too flexible memorises the noise: <b>overfitting</b>, high variance. Training error keeps falling as complexity grows, but error on new data falls and then rises again. The sweet spot is the bottom of that U.`,
ex:R`<p>One student learns only "the answer is usually C" (underfits). Another memorises every past paper word for word and panics at a new question (overfits). The one who learns the method does best on the real exam.</p>`,
steps:[R`True pattern: a sine wave. We see 20 noisy training points and keep 100 fresh test points aside.`,R`Degree 1 (a straight line): misses the curve. Train and test errors are both high: bias.`,R`Degree 3–5: follows the curve, ignores the noise. Test error is lowest.`,R`Degree 15: wiggles through nearly every training point. Training error ≈ 0, but test error explodes: variance.`,R`Expected test error = bias² + variance + irreducible noise. Fixes for overfitting: more data, simpler model, regularisation, early stopping.`],
f:[R`E\big[(y-\hat f(x))^2\big]=\text{Bias}[\hat f]^2+\text{Var}[\hat f]+\sigma^2`],
code:R`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
model = make_pipeline(PolynomialFeatures(15), LinearRegression()).fit(x_train, y_train)`,
viz(box,P){const r=P.rng(10),f=x=>Math.sin(3*x),xt=P.range(20).map(()=>r()*2-1),yt=xt.map(x=>f(x)+.25*P.randn(r)),xv=P.range(100).map(()=>r()*2-1),yv=xv.map(x=>f(x)+.25*P.randn(r));
const curve=P.range(15).map(d=>{const w=P.polyfit(xt,yt,d+1);const e=(xs,ys)=>P.mean(xs.map((x,i)=>(P.polyval(w,x)-ys[i])**2));return[e(xt,yt),e(xv,yv)]});
P.ctl(box,[{k:'d',l:'Polynomial degree',min:1,max:15,v:3}],(v,[a,b],info)=>{
 const w=P.polyfit(xt,yt,v.d),xs=P.ls(-1,1,300);
 P.plot(a,[P.S(xv,yv,'test',C.dusk,{marker:{size:5,opacity:.6}}),P.S(xt,yt,'train',C.teal,{marker:{size:9}}),P.L(xs,xs.map(x=>P.polyval(w,x)),'model',C.rose)],{yaxis:{range:[-2,2]}});
 const ds=P.range(15).map(i=>i+1);
 P.plot(b,[P.L(ds,curve.map(c=>c[0]),'train error',C.teal,{mode:'lines+markers'}),P.L(ds,curve.map(c=>c[1]),'test error',C.rose,{mode:'lines+markers'}),P.L([v.d,v.d],[0,1],'',C.ink,{line:{dash:'dot',width:1},showlegend:false})],{xaxis:{title:'degree'},yaxis:{type:'log',title:'mean squared error'}});
 const [tr,te]=curve[v.d-1];info.innerHTML=P.kv([['train MSE',P.f(tr,4)],['test MSE',P.f(te,4),1],['diagnosis',v.d<3?'underfitting':te>2*Math.min(...curve.map(c=>c[1]))?'overfitting':'about right']]);
},{n:2,h:320})}}
);
}
