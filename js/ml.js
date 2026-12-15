{
const sig=z=>1/(1+Math.exp(-z));
const G=P.ls(-2,3,45),GY=P.ls(-1.6,2.1,45);
const tree=(X,y,idx,depth,minLeaf,r,mf)=>{
 const n=idx.length,p=P.sum(idx.map(i=>y[i]))/n;
 if(depth===0||p===0||p===1||n<2*minLeaf)return{p};
 let best=null;const feats=mf&&r?[Math.floor(r()*2)]:[0,1];
 for(const f of feats){const s=[...idx].sort((a,b)=>X[a][f]-X[b][f]);let l1=0;const t1=P.sum(s.map(i=>y[i]));
  for(let k=0;k<n-1;k++){l1+=y[s[k]];const nl=k+1,nr=n-nl;if(nl<minLeaf||nr<minLeaf||X[s[k]][f]===X[s[k+1]][f])continue;const pl=l1/nl,pr=(t1-l1)/nr,g=nl*2*pl*(1-pl)+nr*2*pr*(1-pr);if(!best||g<best.g)best={g,f,t:(X[s[k]][f]+X[s[k+1]][f])/2}}}
 if(!best)return{p};
 return{p,f:best.f,t:best.t,l:tree(X,y,idx.filter(i=>X[i][best.f]<=best.t),depth-1,minLeaf,r,mf),r:tree(X,y,idx.filter(i=>X[i][best.f]>best.t),depth-1,minLeaf,r,mf)};
};
const pred=(n,x)=>n.l?pred(x[n.f]<=n.t?n.l:n.r,x):n.p;
const leaves=n=>n.l?leaves(n.l)+leaves(n.r):1;
const moonData=seed=>{const r=P.rng(seed),d=P.moons(r,240,.22);return{X:d.x.map((x,i)=>[x,d.y[i]]),y:d.c}};
const tr0=moonData(3),te0=moonData(99);
const regions=(fn,tr,extra=[])=>[{type:'heatmap',x:G,y:GY,z:GY.map(b=>G.map(a=>fn([a,b]))),colorscale:CS2,zmin:0,zmax:1,showscale:false,opacity:.75,hoverinfo:'skip'},P.S(tr.X.map(p=>p[0]),tr.X.map(p=>p[1]),'',tr.y.map(c=>c?C.rose:C.teal),{marker:{size:6,line:{color:'#1a0f1f',width:1}}}),...extra];
const acc=(fn,d)=>P.mean(d.X.map((x,i)=>+((fn(x)>.5)===!!d.y[i])));
const rlay={showlegend:false,xaxis:{range:[-2,3]},yaxis:{range:[-1.6,2.1]}};

T.push(
{id:'linear-regression',m:'ml',t:'Linear regression',
why:R`Linear regression draws the straight line through the data that makes the squared vertical errors (residuals) as small as possible. The slope says how much y changes for one unit of x; the intercept is the value at x = 0. It is the starting point of all of machine learning, and the 3D chart shows why: its error surface is a single smooth bowl.`,
ex:R`<p>Hours studied (x) vs test score out of 10 (y) for five students: (1, 2), (2, 4), (3, 5), (4, 4), (5, 5). The best line is score = 2.2 + 0.6 × hours: each extra hour is worth about 0.6 marks.</p>`,
steps:[R`Means: \(\bar x=3\), \(\bar y=4\).`,R`\(S_{xy}=\sum(x-\bar x)(y-\bar y)=6\) and \(S_{xx}=\sum(x-\bar x)^2=10\).`,R`Slope \(b_1=S_{xy}/S_{xx}=0.6\). Intercept \(b_0=\bar y-b_1\bar x=4-1.8=2.2\).`,R`Predictions: 2.8, 3.4, 4.0, 4.6, 5.2. Residuals: −0.8, 0.6, 1.0, −0.6, −0.2.`,R`Sum of squared errors = 0.64 + 0.36 + 1 + 0.36 + 0.04 = 2.4, so MSE = 0.48.`,R`\(R^2=1-\text{SSE}/\text{SST}=1-2.4/6=0.6\): the line explains 60% of the variation in scores.`],
f:[R`\hat y=b_0+b_1x\qquad b_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}\qquad b_0=\bar y-b_1\bar x\qquad \text{MSE}=\frac1n\sum(y_i-\hat y_i)^2`],
code:R`import numpy as np
from sklearn.linear_model import LinearRegression
x = np.array([[1], [2], [3], [4], [5]]); y = [2, 4, 5, 4, 5]
m = LinearRegression().fit(x, y)
print(m.intercept_, m.coef_, m.score(x, y))   # 2.2 [0.6] 0.6`,
note:'Left: drag the sliders to fit the line by hand; dotted lines are residuals. Right: the error (MSE) for every possible slope and intercept. Your guess is the white dot, the best fit is the bottom of the bowl.',
viz(box,P){const r=P.rng(5),x=P.range(14).map(()=>1+r()*9),y=x.map(t=>3+.8*t+1.3*P.randn(r)),mx=P.mean(x),my=P.mean(y),b1=P.sum(x.map((t,i)=>(t-mx)*(y[i]-my)))/P.sum(x.map(t=>(t-mx)**2)),b0=my-b1*mx,mse=(a,b)=>P.mean(x.map((t,i)=>(y[i]-a-b*t)**2));
const A=P.ls(-2,8,40),Bs=P.ls(-.2,1.8,40),Z=Bs.map(b=>A.map(a=>mse(a,b)));let ctl;
ctl=P.ctl(box,[{k:'b0',l:'Intercept',min:-2,max:8,step:.1,v:6},{k:'b1',l:'Slope',min:-.2,max:1.8,step:.02,v:.2},{btn:'Snap to best fit',k:'fit'}],(v,[a,b],info,ev)=>{
 if(ev==='fit'){v.b0=+b0.toFixed(1);v.b1=+b1.toFixed(2);a.parentNode.parentNode.querySelectorAll('input[type=range]').forEach((el,i)=>{el.value=i?v.b1:v.b0;el.previousSibling.textContent=el.value})}
 const lx=[],ly=[];x.forEach((t,i)=>{lx.push(t,t,null);ly.push(y[i],v.b0+v.b1*t,null)});
 P.plot(a,[P.L(lx,ly,'residuals',C.dusk,{line:{dash:'dot',width:1.5}}),P.S(x,y,'data',C.teal),P.L([0,11],[v.b0,v.b0+11*v.b1],'your line',C.rose)],{showlegend:false,xaxis:{range:[0,11]},yaxis:{range:[0,16]}});
 P.plot(b,[{type:'surface',x:A,y:Bs,z:Z,colorscale:CS,showscale:false,opacity:.85},{type:'scatter3d',mode:'markers',x:[v.b0],y:[v.b1],z:[mse(v.b0,v.b1)],marker:{size:6,color:'#fff'}},{type:'scatter3d',mode:'markers',x:[b0],y:[b1],z:[mse(b0,b1)],marker:{size:5,color:C.teal}}],{showlegend:false,scene:{xaxis:{title:'intercept'},yaxis:{title:'slope'},zaxis:{title:'MSE'},camera:{eye:{x:1.5,y:-1.6,z:.9}}}});
 info.innerHTML=P.kv([['your MSE',P.f(mse(v.b0,v.b1),3),1],['best MSE',P.f(mse(b0,b1),3)],['best line','y = '+P.f(b0)+' + '+P.f(b1)+'x']]);
},{n:2,h:360});box.querySelectorAll('input[type=range]').forEach(el=>{el.previousSibling.textContent=el.value})}},

{id:'multiple-regression',m:'ml',t:'Multiple regression',
why:R`With two features the best fit is a plane in 3D; with more it is a hyperplane you cannot draw but can compute. Each coefficient is the effect of one feature <i>holding the others fixed</i>. The solution comes from one matrix formula, the normal equation.`,
ex:R`<p>Flat price (₹ lakh) from area (hundreds of sq ft) and age (years): price ≈ 10 + 4 × area − 0.8 × age. Comparing two flats of the same age, each extra 100 sq ft adds ₹4 lakh; comparing flats of the same size, each extra year knocks off ₹0.8 lakh.</p>`,
steps:[R`Build the design matrix \(X\): a column of 1s (for the intercept), a column of areas, a column of ages.`,R`Solve \(\beta=(X^TX)^{-1}X^Ty\). Libraries use a more stable method (QR or SVD) but the answer is the same.`,R`Read coefficients: intercept, area effect, age effect.`,R`Check residuals for patterns; a curve left in the residuals means a missing feature.`,R`Watch for <b>multicollinearity</b>: if two features move together (area and number of rooms), their coefficients become unstable and hard to interpret.`],
f:[R`\hat y=\beta_0+\beta_1x_1+\dots+\beta_px_p\qquad \boldsymbol\beta=(X^TX)^{-1}X^T\mathbf y`],
code:R`import statsmodels.api as sm
X = sm.add_constant(df[["area", "age"]])
print(sm.OLS(df["price"], X).fit().summary())`,
note:'Sample data generated from price = 10 + 4·area + (your age effect)·age + noise. The plane is the least-squares fit.',
viz(box,P){P.ctl(box,[{k:'b2',l:'True age effect',min:-2,max:1,step:.1,v:-.8},{k:'s',l:'Noise',min:0,max:8,step:.5,v:3}],(v,el,info)=>{
 const r=P.rng(14),X=[],y=[];for(let i=0;i<60;i++){const a=5+r()*15,g=r()*25;X.push([1,a,g]);y.push(10+4*a+v.b2*g+v.s*P.randn(r))}
 const w=P.lstsq(X,y),ga=P.ls(5,20,2),gg=P.ls(0,25,2),pr=X.map(x=>w[0]+w[1]*x[1]+w[2]*x[2]),m=P.mean(y);
 P.plot(el,[{type:'scatter3d',mode:'markers',x:X.map(r=>r[1]),y:X.map(r=>r[2]),z:y,marker:{size:4,color:C.rose}},{type:'surface',x:ga,y:gg,z:gg.map(g=>ga.map(a=>w[0]+w[1]*a+w[2]*g)),opacity:.45,showscale:false,colorscale:[[0,C.teal],[1,C.teal]]}],{showlegend:false,scene:{xaxis:{title:'area'},yaxis:{title:'age'},zaxis:{title:'price'},camera:{eye:{x:1.7,y:-1.4,z:.7}}}});
 info.innerHTML=P.kv([['intercept',P.f(w[0])],['area coef',P.f(w[1]),1],['age coef',P.f(w[2]),1],['R²',P.f(1-P.sum(pr.map((p,i)=>(y[i]-p)**2))/P.sum(y.map(t=>(t-m)**2)),3)]]);
},{h:440})}},

{id:'regularization',m:'ml',t:'Regularisation: Ridge and Lasso',
why:R`Regularisation adds a penalty for large weights to the loss, so the model prefers simpler explanations. <b>Ridge</b> (L2 penalty) shrinks all weights smoothly toward zero. <b>Lasso</b> (L1 penalty) pushes some weights to exactly zero, so it also selects features. The strength \(\lambda\) is tuned with cross-validation.`,
ex:R`<p>Predicting sales from 50 marketing variables with only 100 weeks of data, plain regression overfits wildly. Lasso keeps the handful that matter (say TV, search ads and price) and zeroes the rest.</p>`,
steps:[R`Ridge loss: \(\text{MSE}+\lambda\sum w_j^2\). Lasso loss: \(\text{MSE}+\lambda\sum|w_j|\).`,R`One standardised feature with plain estimate \(w=0.6\): Ridge gives \(w/(1+\lambda)\), so \(\lambda=1\) halves it to 0.3, and it never reaches 0.`,R`Lasso gives \(\text{sign}(w)\max(|w|-\lambda,0)\): \(\lambda=0.2\) gives 0.4, \(\lambda=0.7\) gives exactly 0.`,R`Increase \(\lambda\): weights shrink, training error rises, test error first falls (less overfitting) then rises (underfitting).`,R`Always scale features first, or the penalty treats them unequally.`],
f:[R`\text{Ridge: }\min_w\ \tfrac{1}{2n}\|y-Xw\|^2+\tfrac{\lambda}{2}\|w\|_2^2\qquad \text{Lasso: }\min_w\ \tfrac{1}{2n}\|y-Xw\|^2+\lambda\|w\|_1`],
code:R`from sklearn.linear_model import RidgeCV, LassoCV
lasso = LassoCV(cv=5).fit(X_scaled, y)
print(lasso.alpha_, lasso.coef_)   # many coefficients exactly 0`,
note:'Eight features, only three truly matter (sample data). Left: each line is one coefficient as λ grows. Right: error on fresh test data.',
viz(box,P){const r=P.rng(7),p=8,tw=[3,-2,1.5,0,0,0,0,0],mk=n=>{const X=P.range(n).map(()=>{const z=P.randn(r);return P.range(p).map(j=>j<4?P.randn(r)+.5*z:P.randn(r))});return{X,y:X.map(x=>P.sum(x.map((v,j)=>v*tw[j]))+2*P.randn(r))}},tr=mk(40),te=mk(300);
const n=tr.X.length,fit=(lam,kind)=>{if(kind==='ridge'){const A=P.range(p).map(i=>P.range(p).map(j=>P.sum(tr.X.map(x=>x[i]*x[j]))/n+(i===j?lam:0))),b=P.range(p).map(i=>P.sum(tr.X.map((x,k)=>x[i]*tr.y[k]))/n);return P.solve(A,b)}
 const w=Array(p).fill(0);for(let it=0;it<200;it++)for(let j=0;j<p;j++){let rho=0,zz=0;tr.X.forEach((x,k)=>{const pr=P.sum(x.map((v,i)=>v*w[i]));rho+=x[j]*(tr.y[k]-pr+x[j]*w[j]);zz+=x[j]*x[j]});rho/=n;zz/=n;w[j]=Math.sign(rho)*Math.max(Math.abs(rho)-lam,0)/zz}return w};
const L=P.ls(-3,1.3,36).map(e=>10**e),cache={};
P.ctl(box,[{k:'kind',l:'Penalty',opt:[['lasso','Lasso (L1)'],['ridge','Ridge (L2)']]},{k:'e',l:'log₁₀ λ',min:-3,max:1.3,step:.1,v:-.5}],(v,[a,b],info)=>{
 const ws=cache[v.kind]||(cache[v.kind]=L.map(l=>fit(l,v.kind))),err=ws.map(w=>P.mean(te.X.map((x,k)=>(te.y[k]-P.sum(x.map((t,i)=>t*w[i])))**2))),lam=10**v.e,w=fit(lam,v.kind);
 P.plot(a,[...P.range(p).map(j=>P.L(L,ws.map(w=>w[j]),'w'+(j+1),j<3?PAL[j]:'rgba(207,193,216,.5)',{line:{width:j<3?2.5:1.2}})),P.L([lam,lam],[-3,3.5],'',C.ink,{line:{dash:'dot',width:1}})],{showlegend:false,xaxis:{type:'log',title:'λ'},yaxis:{title:'coefficient'}});
 P.plot(b,[P.L(L,err,'test MSE',C.rose),P.S([lam],[P.mean(te.X.map((x,k)=>(te.y[k]-P.sum(x.map((t,i)=>t*w[i])))**2))],'',C.ink,{marker:{size:10}})],{showlegend:false,xaxis:{type:'log',title:'λ'},yaxis:{title:'test MSE'}});
 info.innerHTML=P.kv([['weights exactly 0',w.filter(x=>Math.abs(x)<1e-6).length+' of 8',1],['w1, w2, w3',w.slice(0,3).map(x=>P.f(x)).join(', ')]]);
},{n:2,h:320})}},

{id:'logistic-regression',m:'ml',t:'Logistic regression',
why:R`For yes/no outcomes. Compute a linear score \(z=wx+b\), then squash it through the <b>sigmoid</b> into a probability between 0 and 1. Train by minimising log loss (cross-entropy), which punishes confident wrong answers hardest. Each weight has a clean meaning: \(e^w\) is how much the odds multiply per unit of x.`,
ex:R`<p>Pass/fail vs hours studied: \(P(\text{pass})=\sigma(-4+1.5\times\text{hours})\). At 3 hours, \(z=0.5\) and \(P=0.62\). Each extra hour multiplies the odds of passing by \(e^{1.5}\approx4.5\).</p>`,
steps:[R`Score: \(z=-4+1.5\times3=0.5\).`,R`Sigmoid: \(\sigma(0.5)=1/(1+e^{-0.5})=1/1.607=0.62\).`,R`If the student passed (y = 1), the loss is \(-\ln0.62=0.48\). If they failed, \(-\ln0.38=0.97\).`,R`Gradient of the loss for one example: \((p-y)\,x\) for \(w\) and \((p-y)\) for \(b\). Simple and elegant.`,R`Decision boundary: \(p=0.5\) where \(z=0\), i.e. hours \(=4/1.5=2.67\).`],
f:[R`p=\sigma(z)=\frac{1}{1+e^{-z}},\ z=w^Tx+b\qquad L=-\frac1n\sum\big[y_i\ln p_i+(1-y_i)\ln(1-p_i)\big]`],
code:R`from sklearn.linear_model import LogisticRegression
m = LogisticRegression().fit(hours.reshape(-1, 1), passed)
print(m.coef_, m.intercept_, m.predict_proba([[3]]))`,
note:'Left: students (dots at 0 = failed, 1 = passed) and your sigmoid. Right: log loss for every (w, b); the white dot is you.',
viz(box,P){const r=P.rng(8),x=P.range(40).map(()=>r()*8),y=x.map(h=>+(r()<sig(-4+1.4*h))),ll=(w,b)=>-P.mean(x.map((h,i)=>{const p=Math.min(1-1e-9,Math.max(1e-9,sig(w*h+b)));return y[i]?Math.log(p):Math.log(1-p)}));
let bw=1,bb=0;for(let i=0;i<4000;i++){let gw=0,gb=0;x.forEach((h,k)=>{const e=sig(bw*h+bb)-y[k];gw+=e*h;gb+=e});bw-=.05*gw/40;bb-=.05*gb/40}
const W=P.ls(0,3,40),Bv=P.ls(-10,2,40),Z=Bv.map(b=>W.map(w=>ll(w,b)));
P.ctl(box,[{k:'w',l:'Weight w',min:0,max:3,step:.05,v:.6},{k:'b',l:'Bias b',min:-10,max:2,step:.1,v:-1},{btn:'Fit by gradient descent',k:'fit'}],(v,[a,b],info,ev)=>{
 if(ev==='fit'){v.w=+bw.toFixed(2);v.b=+bb.toFixed(1);box.querySelectorAll('input[type=range]').forEach((el,i)=>{el.value=i?v.b:v.w;el.previousSibling.textContent=el.value})}
 const xs=P.ls(0,8,200);
 P.plot(a,[P.S(x,y.map(t=>t+(t?-.03:.03)),'students',y.map(t=>t?C.rose:C.teal)),P.L(xs,xs.map(h=>sig(v.w*h+v.b)),'P(pass)',C.sun),P.L([0,8],[.5,.5],'',C.dusk,{line:{dash:'dot',width:1}})],{showlegend:false,xaxis:{title:'hours studied'},yaxis:{title:'P(pass)',range:[-.1,1.1]}});
 P.plot(b,[{type:'contour',x:W,y:Bv,z:Z,colorscale:CS,showscale:false,contours:{coloring:'heatmap',start:0,end:3,size:.15}},P.S([v.w],[v.b],'',C.ink,{marker:{size:11}}),P.S([bw],[bb],'',C.teal,{marker:{size:9,symbol:'x'}})],{showlegend:false,xaxis:{title:'w'},yaxis:{title:'b'}});
 info.innerHTML=P.kv([['your log loss',P.f(ll(v.w,v.b),3),1],['best log loss',P.f(ll(bw,bb),3)],['boundary at',v.w>0?P.f(-v.b/v.w,2)+' hours':'—'],['odds × per hour',P.f(Math.exp(v.w),2)]]);
},{n:2,h:320})}},

{id:'knn',m:'ml',t:'K-nearest neighbours',
why:R`To classify a new point, find the k closest labelled points and let them vote. There is no training step; all the work happens at prediction time. Small k follows every quirk of the data (overfits); large k smooths everything (underfits). Because it uses distances, features must be scaled.`,
ex:R`<p>To guess which cricket team a new neighbour supports, ask the 5 nearest houses and go with the majority. Recommenders do the same: "users most similar to you liked…".</p>`,
steps:[R`Query point \(q=(2,3)\). Labelled points: A (1,1) red, B (3,4) blue, C (2,5) blue, D (4,2) red, E (1,3) red.`,R`Distances to q: A 2.24, B 1.41, C 2.00, D 2.24, E 1.00.`,R`Sort: E (red), B (blue), C (blue), A, D.`,R`k = 1: nearest is E → red.`,R`k = 3: E, B, C → 1 red vs 2 blue → blue. The choice of k changes the answer.`,R`Pick k by cross-validation; an odd k avoids ties in two-class problems.`],
f:[R`\hat y(q)=\text{majority}\{y_i: x_i\in N_k(q)\}\qquad d(a,b)=\sqrt{\sum_j(a_j-b_j)^2}`],
code:R`from sklearn.neighbors import KNeighborsClassifier
knn = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)
print(knn.score(X_test, y_test))`,
note:'Background colour shows what the model would predict anywhere. Lines connect the query (white) to its k neighbours.',
viz(box,P){const X=tr0.X.slice(0,120),y=tr0.y.slice(0,120),knn=(q,k)=>{const d=X.map((p,i)=>[(p[0]-q[0])**2+(p[1]-q[1])**2,i]).sort((a,b)=>a[0]-b[0]).slice(0,k);return d};
P.ctl(box,[{k:'k',l:'k',min:1,max:51,step:2,v:5},{k:'qx',l:'Query x',min:-1.8,max:2.8,step:.05,v:.5},{k:'qy',l:'Query y',min:-1.4,max:1.9,step:.05,v:.3}],(v,el,info)=>{
 const fn=q=>P.mean(knn(q,v.k).map(d=>y[d[1]])),nb=knn([v.qx,v.qy],v.k),lx=[],ly=[];nb.forEach(([,i])=>{lx.push(v.qx,X[i][0],null);ly.push(v.qy,X[i][1],null)});const p=fn([v.qx,v.qy]);
 P.plot(el,regions(fn,{X,y},[P.L(lx,ly,'',C.ink,{line:{width:1}}),P.S([v.qx],[v.qy],'',C.ink,{marker:{size:14,symbol:'star'}})]),rlay);
 info.innerHTML=P.kv([['rose votes',Math.round(p*v.k)+' of '+v.k],['prediction',p>.5?'rose':'teal',1],['test accuracy',P.f(100*acc(fn,te0),1)+'%']]);
},{h:400})}},

{id:'naive-bayes',m:'ml',t:'Naive Bayes',
why:R`Naive Bayes applies Bayes' theorem with one bold shortcut: it assumes features are independent of each other within each class. The assumption is usually false, yet the classifier is fast, needs little data and works remarkably well for text: spam filtering, sentiment, topic tagging.`,
ex:R`<p>An email contains "free" and "win". Spam emails often contain those words; normal ones rarely do. Multiplying the clues gives a 99.5% spam probability.</p>`,
steps:[R`Priors from training data: \(P(\text{spam})=0.4\), \(P(\text{ham})=0.6\).`,R`Word likelihoods: \(P(\text{free}\mid\text{spam})=0.30\), \(P(\text{free}\mid\text{ham})=0.02\); \(P(\text{win}\mid\text{spam})=0.20\), \(P(\text{win}\mid\text{ham})=0.01\).`,R`Spam score: \(0.4\times0.30\times0.20=0.024\).`,R`Ham score: \(0.6\times0.02\times0.01=0.00012\).`,R`Normalise: \(0.024/(0.024+0.00012)=0.995\).`,R`Laplace smoothing adds 1 to every word count so an unseen word does not force a probability of 0. In practice sum log-probabilities to avoid tiny numbers.`],
f:[R`P(c\mid x_1..x_n)\ \propto\ P(c)\prod_{j=1}^nP(x_j\mid c)\qquad \hat c=\arg\max_c\Big[\log P(c)+\sum_j\log P(x_j\mid c)\Big]`],
code:R`from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
vec = CountVectorizer(); X = vec.fit_transform(emails)
nb = MultinomialNB(alpha=1).fit(X, labels)`,
note:'Gaussian naive Bayes on two features. Each class is modelled as an axis-aligned bell (the contours); the background is P(rose | x). Raise the prior and the rose region grows.',
viz(box,P){P.ctl(box,[{k:'pr',l:'Prior P(rose)',min:.05,max:.95,step:.05,v:.5},{k:'g',l:'Separation',min:0,max:3,step:.1,v:1.5}],(v,el,info)=>{
 const r=P.rng(4),A=P.blobs(r,[[0,0]],80,.7),B=P.blobs(r,[[v.g,v.g*.5]],80,.7),cls=[A,B].map(d=>({mx:P.mean(d.x),my:P.mean(d.y),sx:P.sd(d.x),sy:P.sd(d.y)})),lik=(c,x)=>P.npdf(x[0],c.mx,c.sx)*P.npdf(x[1],c.my,c.sy),fn=x=>{const a=(1-v.pr)*lik(cls[0],x),b=v.pr*lik(cls[1],x);return b/(a+b)};
 const g=P.ls(-2.5,5,45),gy=P.ls(-2.5,4,45);
 P.plot(el,[{type:'heatmap',x:g,y:gy,z:gy.map(b=>g.map(a=>fn([a,b]))),colorscale:CS2,zmin:0,zmax:1,showscale:false,opacity:.7,hoverinfo:'skip'},...cls.map((c,k)=>({type:'contour',x:g,y:gy,z:gy.map(b=>g.map(a=>lik(c,[a,b]))),showscale:false,contours:{coloring:'none'},line:{color:k?C.rose:C.teal,width:1.5},ncontours:4,hoverinfo:'skip'})),P.S(A.x,A.y,'',C.teal,{marker:{size:6}}),P.S(B.x,B.y,'',C.rose,{marker:{size:6}})],{showlegend:false,xaxis:{range:[-2.5,5]},yaxis:{range:[-2.5,4]}});
 const all=[...A.x.map((x,i)=>[[x,A.y[i]],0]),...B.x.map((x,i)=>[[x,B.y[i]],1])];
 info.innerHTML=P.kv([['training accuracy',P.f(100*P.mean(all.map(([x,c])=>+((fn(x)>.5)===!!c))),1)+'%',1],['rose mean',`(${P.f(cls[1].mx)}, ${P.f(cls[1].my)})`]]);
},{h:400})}},

{id:'decision-trees',m:'ml',t:'Decision trees',
why:R`A decision tree asks a series of yes/no questions about the features, like a flowchart. At each step it picks the question that makes the resulting groups as pure as possible, measured by <b>Gini impurity</b> or <b>entropy</b>. Trees are easy to explain and need no scaling, but a deep tree memorises the training data.`,
ex:R`<p>A bank's loan rule: income above ₹50,000? If yes, credit score above 700? If yes, approve. Each question splits applicants into purer groups of "repaid" and "defaulted".</p>`,
steps:[R`Node with 10 applicants: 6 repaid, 4 defaulted. Gini \(=1-(0.6^2+0.4^2)=0.48\).`,R`Candidate split "income > 50k": left 4 (all repaid), right 6 (2 repaid, 4 defaulted).`,R`Gini left = 0. Gini right \(=1-((1/3)^2+(2/3)^2)=0.444\).`,R`Weighted Gini after split \(=0.4\times0+0.6\times0.444=0.267\).`,R`Gain \(=0.48-0.267=0.213\). The tree tries every feature and threshold and keeps the biggest gain.`,R`Repeat on each child until a stopping rule: max depth, minimum samples per leaf, or no gain.`],
f:[R`\text{Gini}=1-\sum_k p_k^2\qquad \text{Entropy}=-\sum_k p_k\log_2p_k\qquad \text{Gain}=I(\text{parent})-\sum_{c}\frac{n_c}{n}I(c)`],
code:R`from sklearn.tree import DecisionTreeClassifier, export_text
t = DecisionTreeClassifier(max_depth=3).fit(X, y)
print(export_text(t, feature_names=["income", "score"]))`,
note:'Each split is a straight horizontal or vertical cut, so regions are boxes. Watch test accuracy as you deepen the tree.',
viz(box,P){P.ctl(box,[{k:'d',l:'Max depth',min:1,max:12,v:3},{k:'m',l:'Min samples per leaf',min:1,max:30,v:1}],(v,el,info)=>{
 const t=tree(tr0.X,tr0.y,P.range(tr0.y.length),v.d,v.m),fn=x=>pred(t,x);
 P.plot(el,regions(fn,tr0),rlay);
 info.innerHTML=P.kv([['leaves',leaves(t)],['train accuracy',P.f(100*acc(fn,tr0),1)+'%'],['test accuracy',P.f(100*acc(fn,te0),1)+'%',1]]);
},{h:400})}},

{id:'random-forest',m:'ml',t:'Random forests',
why:R`One deep tree is jumpy: small changes in the data change it a lot. A random forest trains many deep trees, each on a <b>bootstrap sample</b> of rows and with a random subset of features considered at each split, then averages their votes. The trees make different mistakes, so the mistakes cancel out: far lower variance, little extra bias.`,
ex:R`<p>Ask 500 people to guess the number of sweets in a jar. Individual guesses are wild, but the average is often startlingly close. Each tree is one guesser.</p>`,
steps:[R`Choose the number of trees B (e.g. 300) and max features per split (√p for classification).`,R`For each tree: draw n rows with replacement (about 63% unique rows).`,R`Grow the tree deep; at each split consider only a random subset of features.`,R`Predict by majority vote (classification) or average (regression).`,R`Out-of-bag check: each row was left out of about 37% of trees; scoring it with only those trees gives a free validation estimate.`,R`Feature importance: average impurity drop from each feature across all trees, or permutation importance.`],
f:[R`\hat f(x)=\frac1B\sum_{b=1}^B T_b(x)\qquad \text{Var}(\bar T)=\rho\sigma^2+\frac{1-\rho}{B}\sigma^2`],
code:R`from sklearn.ensemble import RandomForestClassifier
rf = RandomForestClassifier(n_estimators=300, oob_score=True).fit(X, y)
print(rf.oob_score_, rf.feature_importances_)`,
viz(box,P){const forest=[],r=P.rng(1);for(let b=0;b<60;b++){const idx=P.range(tr0.y.length).map(()=>Math.floor(r()*tr0.y.length));forest.push(tree(tr0.X,tr0.y,idx,8,1,r,true))}
P.ctl(box,[{k:'B',l:'Number of trees',min:1,max:60,v:1}],(v,el,info)=>{
 const fs=forest.slice(0,v.B),fn=x=>P.mean(fs.map(t=>pred(t,x)>.5?1:0));
 P.plot(el,regions(fn,tr0),rlay);
 info.innerHTML=P.kv([['trees',v.B],['train accuracy',P.f(100*acc(fn,tr0),1)+'%'],['test accuracy',P.f(100*acc(fn,te0),1)+'%',1]]);
},{h:400})}},

{id:'gradient-boosting',m:'ml',t:'Gradient boosting',
why:R`Boosting builds small trees one after another. Each new tree is trained on the <b>residuals</b> (the errors) of all the trees so far, and its prediction is added with a small learning rate. Step by step the ensemble corrects itself. XGBoost, LightGBM and CatBoost are boosting libraries, and they win most competitions on tabular data.`,
ex:R`<p>Golf: the first shot lands near the hole, and every later putt corrects the remaining distance. Each tree is one putt aimed at what is left.</p>`,
steps:[R`House prices 40, 50, 70. Start with the mean: \(F_0=53.3\).`,R`Residuals: −13.3, −3.3, 16.7.`,R`Tree 1 (a single split) fits them: predicts −8.3 for the first two, +16.7 for the third.`,R`Add with learning rate 0.5: \(F_1=49.2,\ 49.2,\ 61.7\).`,R`New residuals: −9.2, 0.8, 8.3, smaller than before. Tree 2 fits these, and so on.`,R`For other losses the residual is replaced by the negative gradient of the loss: hence "gradient" boosting.`],
f:[R`F_m(x)=F_{m-1}(x)+\eta\,h_m(x)\qquad h_m\approx-\frac{\partial L(y,F)}{\partial F}\Big|_{F_{m-1}}\ \ (=y-F_{m-1}\text{ for squared error})`],
code:R`from xgboost import XGBRegressor
m = XGBRegressor(n_estimators=500, learning_rate=0.05, max_depth=3).fit(X_train, y_train)`,
viz(box,P){const r=P.rng(9),x=P.range(80).map(()=>r()*6).sort((a,b)=>a-b),y=x.map(t=>Math.sin(t)*2+.3*t+.35*P.randn(r));
const stump=res=>{let best=null;for(let k=1;k<x.length;k++){const L=res.slice(0,k),Rr=res.slice(k),ml=P.mean(L),mr=P.mean(Rr),e=P.sum(L.map(t=>(t-ml)**2))+P.sum(Rr.map(t=>(t-mr)**2));if(!best||e<best.e)best={e,t:(x[k-1]+x[k])/2,ml,mr}}return best};
P.ctl(box,[{k:'m',l:'Boosting rounds',min:0,max:200,v:10},{k:'lr',l:'Learning rate',min:.05,max:1,step:.05,v:.3}],(v,[a,b],info)=>{
 const m0=P.mean(y);let F=x.map(()=>m0);const st=[],hist=[P.mean(y.map((t,i)=>(t-F[i])**2))];
 for(let i=0;i<v.m;i++){const s=stump(y.map((t,k)=>t-F[k]));st.push(s);F=F.map((f,k)=>f+v.lr*(x[k]<=s.t?s.ml:s.mr));hist.push(P.mean(y.map((t,k)=>(t-F[k])**2)))}
 const xs=P.ls(0,6,300),fx=t=>m0+v.lr*P.sum(st.map(s=>t<=s.t?s.ml:s.mr));
 P.plot(a,[P.S(x,y,'data',C.teal,{marker:{size:6}}),P.L(xs,xs.map(fx),'ensemble',C.rose,{line:{shape:'hv'}})],{showlegend:false});
 P.plot(b,[P.L(P.range(hist.length),hist,'training MSE',C.sun)],{xaxis:{title:'round'},yaxis:{title:'training MSE',type:'log'},showlegend:false});
 info.innerHTML=P.kv([['trees (stumps)',v.m],['training MSE',P.f(hist[hist.length-1],3),1]]);
},{n:2,h:320})}},

{id:'svm',m:'ml',t:'Support vector machines',
why:R`An SVM finds the boundary with the widest possible margin: the broadest street that separates the classes. Only the points on or inside the edges of the street, the <b>support vectors</b>, decide where it goes. The setting C trades a wide street against points that end up on the wrong side. With a kernel, the same idea draws curved boundaries (see Feature engineering).`,
ex:R`<p>Two villages want a road between them, placed as far from both as possible so neither side gets the traffic noise. Only the houses nearest the road matter for where it goes.</p>`,
steps:[R`Boundary: \(w\cdot x+b=0\). Margin edges: \(w\cdot x+b=\pm1\). Street width \(=2/\|w\|\).`,R`Example \(w=(1,1)\), \(b=-3\): width \(=2/\sqrt2=1.41\).`,R`Point (2, 2) with label +1: \(w\cdot x+b=1\). On the margin edge: hinge loss \(\max(0,1-1)=0\). A support vector.`,R`Point (1.5, 1.5) with label +1: score 0, on the boundary. Hinge loss = 1.`,R`Training minimises \(\frac12\|w\|^2+C\sum\text{hinge}\): wide street, few violations. Large C → narrow street, fewer errors on training data. Small C → wide street, more tolerance.`],
f:[R`\min_{w,b}\ \frac12\|w\|^2+C\sum_i\max\big(0,\ 1-y_i(w\cdot x_i+b)\big)`],
code:R`from sklearn.svm import SVC
svm = SVC(kernel="linear", C=1.0).fit(X, y)
print(len(svm.support_vectors_))
rbf = SVC(kernel="rbf", C=1.0, gamma="scale").fit(X, y)   # curved boundary`,
note:'Rose line: the boundary. Dashed: the margin edges. Ringed points are support vectors.',
viz(box,P){P.ctl(box,[{k:'lc',l:'log₁₀ C',min:-2,max:2,step:.1,v:0},{k:'o',l:'Class overlap',min:.3,max:1.5,step:.05,v:.6}],(v,el,info)=>{
 const r=P.rng(2),d=P.blobs(r,[[-1,-1],[1.2,1]],50,v.o),X=d.x.map((x,i)=>[x,d.y[i]]),y=d.c.map(c=>c?1:-1),n=y.length,C0=10**v.lc,lam=1/(C0*n);let w=[0,0],b=0;
 for(let t=1;t<=3000;t++){const eta=1/(lam*t+50);let g=[lam*w[0],lam*w[1]],gb=0;X.forEach((x,i)=>{if(y[i]*(w[0]*x[0]+w[1]*x[1]+b)<1){g[0]-=y[i]*x[0]/n;g[1]-=y[i]*x[1]/n;gb-=y[i]/n}});w=[w[0]-eta*g[0],w[1]-eta*g[1]];b-=eta*gb}
 const xs=[-4,4],line=c=>xs.map(x=>(c-b-w[0]*x)/w[1]),sv=X.map((x,i)=>y[i]*(w[0]*x[0]+w[1]*x[1]+b)<=1.001),nw=Math.hypot(...w);
 P.plot(el,[P.S(d.x,d.y,'',y.map(c=>c>0?C.rose:C.teal),{marker:{size:8}}),P.S(d.x.filter((_,i)=>sv[i]),d.y.filter((_,i)=>sv[i]),'',C.ink,{marker:{size:15,color:'rgba(0,0,0,0)',line:{color:'#fff',width:1.5}}}),P.L(xs,line(0),'',C.rose,{line:{width:3}}),P.L(xs,line(1),'',C.dusk,{line:{dash:'dash'}}),P.L(xs,line(-1),'',C.dusk,{line:{dash:'dash'}})],{showlegend:false,xaxis:{range:[-4,4],scaleanchor:'y'},yaxis:{range:[-3.5,3.5]}});
 info.innerHTML=P.kv([['C',P.f(C0,2)],['street width 2/‖w‖',P.f(2/nw,2),1],['support vectors',P.sum(sv)],['training accuracy',P.f(100*P.mean(X.map((x,i)=>+(y[i]*(w[0]*x[0]+w[1]*x[1]+b)>0))),1)+'%']]);
},{h:400})}},

{id:'classification-metrics',m:'ml',t:'Confusion matrix, precision, recall and F1',
why:R`Accuracy alone hides how a classifier fails. The <b>confusion matrix</b> counts true positives, false positives, false negatives and true negatives. <b>Precision</b>: of everything flagged, how much was right? <b>Recall</b>: of everything that should have been flagged, how much was caught? <b>F1</b> balances the two. Moving the decision threshold trades one for the other.`,
ex:R`<p>Cancer screening wants high recall: missing a case is far worse than an extra check. A spam filter wants high precision: losing a real email to the spam folder is worse than letting one spam through.</p>`,
steps:[R`100 emails, 20 are spam. The model flags 25: 18 really spam (TP), 7 not (FP).`,R`Missed spam (FN) = 20 − 18 = 2. Correctly passed (TN) = 80 − 7 = 73.`,R`Accuracy = (18 + 73) / 100 = 0.91.`,R`Precision = 18 / 25 = 0.72. Recall = 18 / 20 = 0.90.`,R`F1 = 2 × 0.72 × 0.90 / (0.72 + 0.90) = 0.80.`],
f:[R`\text{Precision}=\frac{TP}{TP+FP}\quad \text{Recall}=\frac{TP}{TP+FN}\quad F_1=\frac{2PR}{P+R}\quad \text{Accuracy}=\frac{TP+TN}{N}`],
code:R`from sklearn.metrics import confusion_matrix, classification_report
print(confusion_matrix(y_true, y_pred))
print(classification_report(y_true, y_pred))`,
viz(box,P){const r=P.rng(3),neg=P.range(300).map(()=>sig(P.randn(r)*1.1-1.2)),pos=P.range(100).map(()=>sig(P.randn(r)*1.1+1));
P.ctl(box,[{k:'t',l:'Decision threshold',min:.02,max:.98,step:.01,v:.5}],(v,[a,b],info)=>{
 const TP=pos.filter(s=>s>=v.t).length,FN=100-TP,FP=neg.filter(s=>s>=v.t).length,TN=300-FP,pr=TP/(TP+FP||1),rc=TP/100,f1=pr+rc?2*pr*rc/(pr+rc):0;
 P.plot(a,[{type:'histogram',x:neg,name:'actually negative',marker:{color:'rgba(111,214,196,.65)'},xbins:{start:0,end:1,size:.04}},{type:'histogram',x:pos,name:'actually positive',marker:{color:'rgba(255,143,163,.65)'},xbins:{start:0,end:1,size:.04}},P.L([v.t,v.t],[0,1],'threshold',C.ink,{yaxis:'y2',line:{dash:'dash'}})],{barmode:'overlay',yaxis2:{overlaying:'y',range:[0,1],visible:false},xaxis:{title:'model score'}});
 P.plot(b,[{type:'heatmap',z:[[TP,FN],[FP,TN]],x:['predicted +','predicted −'],y:['actual +','actual −'],colorscale:CS,showscale:false,text:[['TP '+TP,'FN '+FN],['FP '+FP,'TN '+TN]],texttemplate:'%{text}',textfont:{size:18,color:'#fff'},xgap:4,ygap:4}],{yaxis:{autorange:'reversed'},margin:{l:70,t:10,r:10,b:40}});
 info.innerHTML=P.kv([['accuracy',P.f((TP+TN)/400,3)],['precision',P.f(pr,3),1],['recall',P.f(rc,3),1],['F1',P.f(f1,3)]]);
},{n:2,h:300})}},

{id:'roc-auc',m:'ml',t:'ROC curve and AUC',
why:R`A ROC curve shows every threshold at once: the true positive rate (recall) against the false positive rate as the threshold slides from strict to lenient. The area under it, <b>AUC</b>, is the probability that a random positive gets a higher score than a random negative. 0.5 is coin-flipping, 1.0 is perfect separation.`,
ex:R`<p>A credit model with AUC 0.80 ranks a randomly picked defaulter as riskier than a randomly picked good customer 80% of the time, whatever cutoff the bank later chooses.</p>`,
steps:[R`Scores: positives 0.9 and 0.6; negatives 0.7 and 0.2.`,R`Compare every positive–negative pair: (0.9 vs 0.7) ✓, (0.9 vs 0.2) ✓, (0.6 vs 0.7) ✗, (0.6 vs 0.2) ✓.`,R`AUC = 3 correct pairs / 4 = 0.75.`,R`Each threshold gives one point (FPR, TPR); joining them gives the curve.`,R`When positives are very rare, also look at the precision–recall curve: ROC can look rosy while precision is poor.`],
f:[R`\text{TPR}=\frac{TP}{TP+FN}\qquad \text{FPR}=\frac{FP}{FP+TN}\qquad \text{AUC}=P(s_+>s_-)`],
code:R`from sklearn.metrics import roc_auc_score, roc_curve
print(roc_auc_score(y_true, scores))
fpr, tpr, thr = roc_curve(y_true, scores)`,
viz(box,P){const r=P.rng(4),zn=P.range(400).map(()=>P.randn(r)),zp=P.range(400).map(()=>P.randn(r));
P.ctl(box,[{k:'d',l:'How well the model separates',min:0,max:4,step:.1,v:1.5},{k:'t',l:'Threshold',min:-3,max:6,step:.1,v:.8}],(v,[a,b],info)=>{
 const pos=zp.map(z=>z+v.d),ts=P.ls(-4,8,120),roc=ts.map(t=>[zn.filter(s=>s>=t).length/400,pos.filter(s=>s>=t).length/400]),sn=[...zn].sort((x,y)=>x-y);
 let auc=0;pos.forEach(p=>{let lo=0,hi=400;while(lo<hi){const m=(lo+hi)>>1;sn[m]<p?lo=m+1:hi=m}auc+=lo});auc/=160000;
 const fp=zn.filter(s=>s>=v.t).length/400,tp=pos.filter(s=>s>=v.t).length/400,xs=P.ls(-4,8,200);
 P.plot(a,[P.L(xs,xs.map(x=>P.npdf(x)),'negatives',C.teal,{fill:'tozeroy',fillcolor:'rgba(111,214,196,.2)'}),P.L(xs,xs.map(x=>P.npdf(x,v.d)),'positives',C.rose,{fill:'tozeroy',fillcolor:'rgba(255,143,163,.2)'}),P.L([v.t,v.t],[0,.42],'threshold',C.ink,{line:{dash:'dash'}})],{yaxis:{visible:false},xaxis:{title:'score'}});
 P.plot(b,[P.L(roc.map(p=>p[0]),roc.map(p=>p[1]),'ROC',C.rose,{fill:'tozeroy',fillcolor:'rgba(255,143,163,.15)'}),P.L([0,1],[0,1],'random',C.dusk,{line:{dash:'dot'}}),P.S([fp],[tp],'this threshold',C.ink,{marker:{size:12}})],{showlegend:false,xaxis:{title:'false positive rate',range:[0,1]},yaxis:{title:'true positive rate',range:[0,1.02]}});
 info.innerHTML=P.kv([['AUC',P.f(auc,3),1],['TPR here',P.f(tp,3)],['FPR here',P.f(fp,3)]]);
},{n:2,h:320})}},

{id:'regression-metrics',m:'ml',t:'Regression metrics: MAE, MSE, RMSE, R²',
why:R`<b>MAE</b> is the average size of the error, in the target's units, and treats all errors equally. <b>MSE</b> squares errors so big misses dominate; <b>RMSE</b> is its square root, back in the target's units. <b>R²</b> compares your model with simply predicting the mean: 1 is perfect, 0 is no better than the mean, negative is worse.`,
ex:R`<p>A delivery-time model is off by 2, −3, 1 and 10 minutes on four orders. MAE says "typically 4 minutes off". RMSE says 5.3, because that one 10-minute miss is weighted heavily. If late deliveries are costly, RMSE is the metric to watch.</p>`,
steps:[R`Errors: 2, −3, 1, 10.`,R`MAE = (2 + 3 + 1 + 10) / 4 = 4.`,R`MSE = (4 + 9 + 1 + 100) / 4 = 28.5.`,R`RMSE = √28.5 = 5.34.`,R`R² = 1 − SSE / SST, where SST is the squared error of always predicting the mean.`,R`MAPE (mean absolute percentage error) is easy to explain but breaks down when actual values are near 0.`],
f:[R`\text{MAE}=\frac1n\sum|y_i-\hat y_i|\quad \text{RMSE}=\sqrt{\frac1n\sum(y_i-\hat y_i)^2}\quad R^2=1-\frac{\sum(y_i-\hat y_i)^2}{\sum(y_i-\bar y)^2}`],
code:R`from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
print(mean_absolute_error(y, p), mean_squared_error(y, p) ** 0.5, r2_score(y, p))`,
viz(box,P){const r=P.rng(6),y=P.range(30).map(()=>20+15*r()),pr0=y.map(t=>t+2*P.randn(r));
P.ctl(box,[{k:'e',l:'Size of one big miss',min:0,max:40,v:10}],(v,[a,b],info)=>{
 const pr=pr0.map((p,i)=>i===0?y[0]+v.e:p),e=pr.map((p,i)=>p-y[i]),m=P.mean(y),mae=P.mean(e.map(Math.abs)),mse=P.mean(e.map(x=>x*x)),r2=1-P.sum(e.map(x=>x*x))/P.sum(y.map(t=>(t-m)**2));
 P.plot(a,[P.L([15,75],[15,75],'perfect',C.dusk,{line:{dash:'dot'}}),P.S(y,pr,'',pr.map((_,i)=>i?C.teal:C.rose),{marker:{size:9}})],{showlegend:false,xaxis:{title:'actual (min)',range:[15,40]},yaxis:{title:'predicted (min)',range:[15,75]}});
 P.plot(b,[P.B(['MAE','RMSE'],[mae,Math.sqrt(mse)],'',[C.teal,C.rose])],{yaxis:{title:'minutes',range:[0,10]},showlegend:false});
 info.innerHTML=P.kv([['MAE',P.f(mae)],['MSE',P.f(mse)],['RMSE',P.f(Math.sqrt(mse)),1],['R²',P.f(r2,3)]]);
},{n:2,h:300})}},

{id:'hyperparameter-tuning',m:'ml',t:'Hyperparameter tuning',
why:R`Hyperparameters are settings you choose before training: tree depth, learning rate, k, λ. You pick them by trying candidates and scoring each with cross-validation. <b>Grid search</b> tries every combination on a fixed grid. <b>Random search</b> samples combinations at random and, for the same budget, usually explores the important settings far better. Bayesian optimisation (e.g. Optuna) uses past results to choose the next try.`,
ex:R`<p>Baking: oven temperature and baking time. A grid tests 5 temperatures × 5 times = 25 cakes but only 5 distinct temperatures. 25 random cakes test 25 distinct temperatures, which helps if temperature is what really matters.</p>`,
steps:[R`Define the search space: learning rate from 0.001 to 1 (log scale), depth 1 to 10.`,R`Pick a budget, e.g. 25 trials.`,R`For each trial, run 5-fold CV and record the mean score.`,R`Keep the best combination; retrain on all training data.`,R`Never tune on the test set: tuning is a form of fitting, and the test score would become optimistic.`],
code:R`from sklearn.model_selection import RandomizedSearchCV
from scipy.stats import loguniform, randint
search = RandomizedSearchCV(model, {"learning_rate": loguniform(1e-3, 1),
                                    "max_depth": randint(1, 11)}, n_iter=25, cv=5)
search.fit(X, y); print(search.best_params_)`,
note:'An illustrative score landscape (made up, not from a real model): the score depends mostly on learning rate. Dots are the trials each strategy makes.',
viz(box,P){const f=(l,d)=>.92*Math.exp(-(((l+1.3)/.35)**2))*(1-.04*Math.abs(d-6)/5)+.04*Math.sin(d)+.3,lx=P.ls(-3,0,50),dx=P.ls(1,10,50),Z=dx.map(d=>lx.map(l=>f(l,d)));let seed=1;
P.ctl(box,[{k:'s',l:'Strategy',opt:[['grid','Grid search'],['rand','Random search']]},{k:'n',l:'Budget (trials)',min:4,max:64,v:25},{btn:'New random draw',k:'re'}],(v,el,info,ev)=>{
 if(ev==='re')seed++;const r=P.rng(seed);let pts=[];if(v.s==='grid'){const g=Math.max(2,Math.round(Math.sqrt(v.n)));for(let i=0;i<g;i++)for(let j=0;j<g;j++)pts.push([-3+3*i/(g-1),1+9*j/(g-1)])}else pts=P.range(v.n).map(()=>[-3+3*r(),1+9*r()]);
 const sc=pts.map(p=>f(...p)),bi=sc.indexOf(Math.max(...sc));
 P.plot(el,[{type:'heatmap',x:lx,y:dx,z:Z,colorscale:CS,showscale:false,hoverinfo:'skip'},P.S(pts.map(p=>p[0]),pts.map(p=>p[1]),'trials',C.teal,{marker:{size:8,line:{color:'#000',width:1}}}),P.S([pts[bi][0]],[pts[bi][1]],'best found',C.ink,{marker:{size:16,symbol:'star'}})],{showlegend:false,xaxis:{title:'log₁₀ learning rate'},yaxis:{title:'max depth'}});
 info.innerHTML=P.kv([['trials',pts.length],['distinct learning rates tried',new Set(pts.map(p=>p[0].toFixed(3))).size],['best score found',P.f(sc[bi],3),1],['true best',P.f(Math.max(...Z.flat()),3)]]);
},{h:380})}},

{id:'class-imbalance',m:'ml',t:'Class imbalance',
why:R`When one class is rare (fraud, disease, churn), a model can score very high accuracy by always predicting the common class, and be useless. Fixes: judge with recall, precision, F1 or PR-AUC; give the rare class more weight in the loss; resample (oversample the rare class, e.g. SMOTE, or undersample the common one); and move the decision threshold.`,
ex:R`<p>10,000 card transactions, 20 frauds. "Always legitimate" scores 99.8% accuracy and catches zero fraud. A real model that catches 15 frauds with 100 false alarms scores <i>lower</i> accuracy (98.95%) but is the one the bank wants.</p>`,
steps:[R`Baseline "always legitimate": accuracy = 9,980 / 10,000 = 99.8%, recall = 0.`,R`Real model: TP = 15, FN = 5, FP = 100, TN = 9,880.`,R`Accuracy = (15 + 9,880) / 10,000 = 98.95%.`,R`Recall = 15 / 20 = 75%. Precision = 15 / 115 = 13%.`,R`Low precision is normal here; the analyst reviews 115 alerts to find 15 frauds. Choose the threshold by the cost of a missed fraud vs a review.`],
code:R`from sklearn.linear_model import LogisticRegression
from imblearn.over_sampling import SMOTE
m = LogisticRegression(class_weight="balanced").fit(X, y)
X_res, y_res = SMOTE().fit_resample(X, y)`,
viz(box,P){const r=P.rng(5),zn=P.range(5000).map(()=>P.randn(r)),zp=P.range(5000).map(()=>P.randn(r)+2);
P.ctl(box,[{k:'p',l:'Rare class share %',min:.2,max:50,step:.2,v:1},{k:'t',l:'Model threshold',min:-1,max:5,step:.1,v:2}],(v,el,info)=>{
 const N=10000,np=Math.round(N*v.p/100),nn=N-np,tp=Math.round(np*zp.filter(s=>s>=v.t).length/5000),fp=Math.round(nn*zn.filter(s=>s>=v.t).length/5000),fn=np-tp,tn=nn-fp,pr=tp/(tp+fp||1),rc=np?tp/np:0,f1=pr+rc?2*pr*rc/(pr+rc):0,base=nn/N;
 P.plot(el,[P.B(['accuracy','precision','recall','F1'],[base,0,0,0],'always predict common class',C.dusk),P.B(['accuracy','precision','recall','F1'],[(tp+tn)/N,pr,rc,f1],'real model',C.rose)],{barmode:'group',yaxis:{range:[0,1.05]}});
 info.innerHTML=P.kv([['rare cases',np],['caught',tp,1],['false alarms',fp],['baseline accuracy',P.f(100*base,1)+'%']]);
},{h:320})}}
);
}
