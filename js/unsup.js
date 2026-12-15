{
const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
const near=(p,cs)=>{let b=0;cs.forEach((c,i)=>{if(d2(p,c)<d2(p,cs[b]))b=i});return b};
const ell=(m,S,k=2)=>{const t=P.ls(0,2*Math.PI,60),a=S[0][0],b=S[0][1],d=S[1][1],tr=a+d,dt=a*d-b*b,l1=tr/2+Math.sqrt(Math.max(0,tr*tr/4-dt)),l2=tr/2-Math.sqrt(Math.max(0,tr*tr/4-dt)),th=Math.abs(b)>1e-12?Math.atan2(l1-a,b):(a>=d?0:Math.PI/2);return[t.map(s=>m[0]+k*(Math.sqrt(l1)*Math.cos(s)*Math.cos(th)-Math.sqrt(Math.max(l2,1e-9))*Math.sin(s)*Math.sin(th))),t.map(s=>m[1]+k*(Math.sqrt(l1)*Math.cos(s)*Math.sin(th)+Math.sqrt(Math.max(l2,1e-9))*Math.sin(s)*Math.cos(th)))]};

T.push(
{id:'k-means',m:'unsup',t:'K-means clustering',
why:R`K-means splits data into k groups. Place k centres, assign every point to its nearest centre, move each centre to the average of its points, and repeat until nothing changes. It minimises the total squared distance from points to their centre (the <b>inertia</b>). Choose k with the elbow of the inertia curve or the silhouette score.`,
ex:R`<p>A supermarket groups customers by yearly spend and visits per month. Four clusters appear: big weekly shoppers, small daily top-ups, occasional bulk buyers and rare visitors. Each gets a different offer.</p>`,
steps:[R`Points on a line: 1, 2, 3, 10, 11, 12. k = 2, start centres at 1 and 2.`,R`Assign: 1 → centre 1; 2, 3, 10, 11, 12 → centre 2.`,R`Update: centre 1 = 1, centre 2 = (2 + 3 + 10 + 11 + 12) / 5 = 7.6.`,R`Assign again: 1, 2, 3 are now closer to 1; 10, 11, 12 to 7.6.`,R`Update: centres 2 and 11. Assigning again changes nothing: converged. Inertia = (1 + 0 + 1) + (1 + 0 + 1) = 4.`,R`Bad starting centres can give a poor answer; k-means++ spreads the starting centres out, and libraries run several starts and keep the best.`],
f:[R`\min_{C_1..C_k}\sum_{j=1}^k\sum_{x\in C_j}\|x-\mu_j\|^2\qquad \mu_j=\frac{1}{|C_j|}\sum_{x\in C_j}x`],
code:R`from sklearn.cluster import KMeans
km = KMeans(n_clusters=4, n_init=10).fit(X)
print(km.cluster_centers_, km.inertia_)`,
note:'Press Step to run one assign-and-update round. The background shows which centre owns each region. Right: the elbow curve.',
viz(box,P){const r=P.rng(6),d=P.blobs(r,[[-2,-1.5],[2,-1],[0,2],[3,2.5]],40,.6),X=d.x.map((x,i)=>[x,d.y[i]]);
const run=(k,seed)=>{const g=P.rng(seed);let c=[X[Math.floor(g()*X.length)]];while(c.length<k){const w=X.map(p=>Math.min(...c.map(q=>d2(p,q)))),s=P.sum(w);let u=g()*s,i=0;while(u>w[i]){u-=w[i];i++}c.push(X[Math.min(i,X.length-1)])}for(let it=0;it<30;it++){const a=X.map(p=>near(p,c));c=c.map((q,j)=>{const m=X.filter((_,i)=>a[i]===j);return m.length?[P.mean(m.map(p=>p[0])),P.mean(m.map(p=>p[1]))]:q})}return P.sum(X.map(p=>d2(p,c[near(p,c)])))};
const elbow=P.range(8).map(k=>run(k+1,3));let cs,it;
const reset=k=>{const g=P.rng(k*7);cs=P.range(k).map(()=>[-4+8*g(),-3+7*g()]);it=0};
P.ctl(box,[{k:'k',l:'Number of clusters k',min:1,max:8,v:4},{btn:'Step',k:'step',pri:1},{btn:'Reset centres',k:'reset'}],(v,[a,b],info,ev)=>{
 if(ev==='init'||ev==='k'||ev==='reset')reset(v.k);
 let as=X.map(p=>near(p,cs));if(ev==='step'){cs=cs.map((q,j)=>{const m=X.filter((_,i)=>as[i]===j);return m.length?[P.mean(m.map(p=>p[0])),P.mean(m.map(p=>p[1]))]:q});as=X.map(p=>near(p,cs));it++}
 const gx=P.ls(-4.5,5,60),gy=P.ls(-4,4.5,60),inertia=P.sum(X.map((p,i)=>d2(p,cs[as[i]])));
 P.plot(a,[{type:'heatmap',x:gx,y:gy,z:gy.map(y=>gx.map(x=>near([x,y],cs))),colorscale:PAL.slice(0,5).map((c,i,arr)=>[i/(arr.length-1),c]).concat([]),zmin:0,zmax:4,opacity:.18,showscale:false,hoverinfo:'skip'},P.S(d.x,d.y,'',as.map(i=>PAL[i%6]),{marker:{size:7}}),P.S(cs.map(c=>c[0]),cs.map(c=>c[1]),'',C.ink,{marker:{size:18,symbol:'x',line:{width:2,color:'#1a0f1f'}}})],{showlegend:false,xaxis:{range:[-4.5,5]},yaxis:{range:[-4,4.5]}});
 P.plot(b,[P.L(P.range(8).map(i=>i+1),elbow,'inertia',C.dusk,{mode:'lines+markers'}),P.S([v.k],[elbow[v.k-1]],'',C.rose,{marker:{size:14}})],{showlegend:false,xaxis:{title:'k',dtick:1},yaxis:{title:'inertia (best run)'}});
 info.innerHTML=P.kv([['rounds run',it],['inertia now',P.f(inertia,1),1]]);
},{n:2,h:360})}},

{id:'hierarchical-clustering',m:'unsup',t:'Hierarchical clustering',
why:R`Agglomerative clustering starts with every point as its own cluster and keeps merging the two closest clusters until one remains. The <b>dendrogram</b> records every merge and its distance. Cut the tree at a chosen height to get clusters; no need to fix k in advance. The <b>linkage</b> defines cluster distance: single (closest pair), complete (farthest pair), average, or Ward (smallest increase in variance).`,
ex:R`<p>Biologists build family trees of species from DNA similarity; this is the same method. Shops use it to organise thousands of products into a category tree.</p>`,
steps:[R`Points on a line: A = 0, B = 1, C = 5, D = 6, E = 15.`,R`Closest pairs: A–B (distance 1) and C–D (1). Merge both at height 1.`,R`Single linkage distance between {A, B} and {C, D}: closest members B and C → 4. Merge at height 4.`,R`Distance from {A, B, C, D} to E: closest member D → 9. Merge at height 9.`,R`Cut at height 5: two clusters, {A, B, C, D} and {E}. Cut at 2: three clusters.`],
f:[R`d_{\text{single}}(A,B)=\min_{a,b}d(a,b)\quad d_{\text{complete}}=\max_{a,b}d(a,b)\quad d_{\text{average}}=\frac{1}{|A||B|}\sum_{a,b}d(a,b)`],
code:R`from scipy.cluster.hierarchy import linkage, dendrogram, fcluster
Z = linkage(X, method="average")
dendrogram(Z); labels = fcluster(Z, t=2.0, criterion="distance")`,
viz(box,P){const r=P.rng(15),d=P.blobs(r,[[0,0],[4,1],[1.5,4]],6,.7),X=d.x.map((x,i)=>[x,d.y[i]]),n=X.length,D=(a,b)=>Math.sqrt(d2(a,b));
const build=link=>{let cl=P.range(n).map(i=>({m:[i],id:i,h:0}));const merges=[];let nid=n;while(cl.length>1){let best=null;for(let i=0;i<cl.length;i++)for(let j=i+1;j<cl.length;j++){const ds=[];cl[i].m.forEach(a=>cl[j].m.forEach(b=>ds.push(D(X[a],X[b]))));const v=link==='single'?Math.min(...ds):link==='complete'?Math.max(...ds):P.mean(ds);if(!best||v<best.v)best={v,i,j}}const A=cl[best.i],B=cl[best.j],N={m:[...A.m,...B.m],id:nid++,h:best.v,a:A,b:B};merges.push(N);cl=cl.filter((_,k)=>k!==best.i&&k!==best.j);cl.push(N)}return cl[0]};
P.ctl(box,[{k:'link',l:'Linkage',opt:[['average','Average'],['single','Single'],['complete','Complete']]},{k:'cut',l:'Cut height',min:.2,max:6,step:.1,v:2.5}],(v,[a,b],info)=>{
 const root=build(v.link),order=[],walk=t=>t.a?(walk(t.a),walk(t.b)):order.push(t.id);walk(root);const pos={};order.forEach((id,i)=>pos[id]=i);
 const lx=[],ly=[],xy=t=>{if(!t.a)return[pos[t.id],0];const p=xy(t.a),q=xy(t.b);lx.push(p[0],p[0],q[0],q[0],null);ly.push(p[1],t.h,t.h,q[1],null);return[(p[0]+q[0])/2,t.h]};xy(root);
 const lab=Array(n).fill(0);let c=0;const cut=t=>{if(t.h<=v.cut||!t.a){t.m.forEach(i=>lab[i]=c);c++}else{cut(t.a);cut(t.b)}};cut(root);
 P.plot(a,[P.S(d.x,d.y,'',lab.map(k=>PAL[k%6]),{marker:{size:12},text:P.range(n).map(String),mode:'markers+text',textposition:'top center',textfont:{color:C.mut,size:11}})],{showlegend:false,xaxis:{scaleanchor:'y'}});
 P.plot(b,[P.L(lx,ly,'',C.dusk,{line:{width:2}}),P.L([-1,n],[v.cut,v.cut],'cut',C.rose,{line:{dash:'dash'}})],{showlegend:false,xaxis:{tickvals:order.map((_,i)=>i),ticktext:order.map(String),title:'point'},yaxis:{title:'merge distance'}});
 info.innerHTML=P.kv([['clusters at this cut',c,1],['final merge height',P.f(root.h,2)]]);
},{n:2,h:340})}},

{id:'dbscan',m:'unsup',t:'DBSCAN',
why:R`DBSCAN defines clusters as dense regions separated by sparse ones. A <b>core point</b> has at least minPts neighbours within radius ε. Clusters grow outward from core points; points reachable from a core point join its cluster; everything else is <b>noise</b>. It finds clusters of any shape, works out how many there are, and flags outliers, but one ε struggles when densities differ.`,
ex:R`<p>GPS pings from a delivery fleet: dense knots reveal depots and popular drop-off spots, whatever their shape, while one-off pings on the highway are labelled noise rather than forced into a cluster.</p>`,
steps:[R`Choose ε (neighbourhood radius) and minPts (e.g. 5).`,R`For each point, count neighbours within ε. At least minPts → core point.`,R`Pick an unvisited core point and start a cluster. Add all its neighbours.`,R`For each added point that is itself core, add its neighbours too. Keep expanding.`,R`Non-core points inside a cluster are border points. Points never reached are noise.`,R`Pick ε from a k-distance plot: sort every point's distance to its k-th neighbour and look for the knee.`],
code:R`from sklearn.cluster import DBSCAN
labels = DBSCAN(eps=0.2, min_samples=5).fit_predict(X)   # -1 means noise`,
viz(box,P){const r=P.rng(11),m=P.moons(r,240,.08),X=[...m.x.map((x,i)=>[x,m.y[i]]),...P.range(25).map(()=>[-1.5+4*r(),-1+2.5*r()])];
P.ctl(box,[{k:'e',l:'Radius ε',min:.05,max:.6,step:.01,v:.18},{k:'m',l:'minPts',min:2,max:20,v:5}],(v,el,info)=>{
 const e2=v.e*v.e,nb=X.map(p=>X.map((q,j)=>d2(p,q)<=e2?j:-1).filter(j=>j>=0)),core=nb.map(a=>a.length>=v.m),lab=Array(X.length).fill(-1);let c=0;
 for(let i=0;i<X.length;i++){if(lab[i]!==-1||!core[i])continue;const q=[i];lab[i]=c;while(q.length){const p=q.pop();if(!core[p])continue;nb[p].forEach(j=>{if(lab[j]===-1){lab[j]=c;q.push(j)}})}c++}
 const noise=lab.filter(l=>l<0).length;
 P.plot(el,[P.S(X.map(p=>p[0]),X.map(p=>p[1]),'',lab.map(l=>l<0?'rgba(207,193,216,.45)':PAL[l%6]),{marker:{size:lab.map((l,i)=>core[i]?8:6),symbol:lab.map(l=>l<0?'x':'circle')}})],{showlegend:false,xaxis:{scaleanchor:'y'}});
 info.innerHTML=P.kv([['clusters found',c,1],['noise points',noise],['core points',P.sum(core)]]);
},{h:400})}},

{id:'gaussian-mixture',m:'unsup',t:'Gaussian mixture models and EM',
why:R`A Gaussian mixture says the data came from several overlapping bell curves, each with its own centre, shape and weight. Unlike k-means it gives <b>soft</b> assignments (point 7 is 70% cluster A, 30% cluster B) and allows stretched, tilted clusters. It is fitted with <b>Expectation–Maximisation</b>: guess memberships, refit the bells, repeat.`,
ex:R`<p>Heights of adults form two overlapping bells, for men and women. A person of 170 cm is not clearly in either; a mixture model says roughly 40% one group, 60% the other, which is more honest than a hard label.</p>`,
steps:[R`Two bells: A ~ N(162, 6²), B ~ N(176, 7²), equal weights 0.5.`,R`E-step for x = 170: density under A = 0.0273, under B = 0.0394.`,R`Responsibility of A = 0.0273 / (0.0273 + 0.0394) = 0.41; of B = 0.59.`,R`M-step: each bell's new mean is the responsibility-weighted average of all points; likewise its variance and weight.`,R`Repeat E and M. The log-likelihood never decreases; stop when it stops improving.`],
f:[R`\gamma_{ik}=\frac{\pi_k\,\mathcal N(x_i\mid\mu_k,\Sigma_k)}{\sum_j\pi_j\,\mathcal N(x_i\mid\mu_j,\Sigma_j)}\qquad \mu_k=\frac{\sum_i\gamma_{ik}x_i}{\sum_i\gamma_{ik}}`],
code:R`from sklearn.mixture import GaussianMixture
gm = GaussianMixture(n_components=3).fit(X)
print(gm.predict_proba(X[:5]))`,
viz(box,P){const r=P.rng(8),X=[];[[[-2,0],[1.2,.9,.4]],[[2,1],[.5,-.3,.5]],[[0,-2.5],[.3,0,1.2]]].forEach(([m,[a,b,c]])=>{for(let i=0;i<70;i++){const u=P.randn(r),w=P.randn(r);X.push([m[0]+a*u,m[1]+b*u+c*w])}});
const N=(x,m,S)=>{const a=S[0][0],b=S[0][1],d=S[1][1],det=a*d-b*b,dx=x[0]-m[0],dy=x[1]-m[1],q=(d*dx*dx-2*b*dx*dy+a*dy*dy)/det;return Math.exp(-q/2)/(2*Math.PI*Math.sqrt(det))};let st;
const reset=()=>{st={it:0,pi:[1/3,1/3,1/3],m:[[-1,2],[1,2.5],[0,1.5]],S:P.range(3).map(()=>[[1,0],[0,1]])}};
P.ctl(box,[{btn:'EM step',k:'step',pri:1},{btn:'Run 10 steps',k:'ten'},{btn:'Reset',k:'reset'}],(v,el,info,ev)=>{
 if(ev==='init'||ev==='reset')reset();
 const resp=()=>X.map(x=>{const p=st.m.map((m,k)=>st.pi[k]*N(x,m,st.S[k])),s=P.sum(p)||1e-300;return p.map(q=>q/s)});
 const reps=ev==='step'?1:ev==='ten'?10:0;
 for(let t=0;t<reps;t++){const g=resp();st.m=st.m.map((_,k)=>{const w=P.sum(g.map(r=>r[k]));const mu=[P.sum(X.map((x,i)=>g[i][k]*x[0]))/w,P.sum(X.map((x,i)=>g[i][k]*x[1]))/w];st.S[k]=[[0,0],[0,0]];X.forEach((x,i)=>{const dx=x[0]-mu[0],dy=x[1]-mu[1];st.S[k][0][0]+=g[i][k]*dx*dx;st.S[k][0][1]+=g[i][k]*dx*dy;st.S[k][1][1]+=g[i][k]*dy*dy});st.S[k][0][0]=st.S[k][0][0]/w+1e-3;st.S[k][1][1]=st.S[k][1][1]/w+1e-3;st.S[k][0][1]/=w;st.S[k][1][0]=st.S[k][0][1];st.pi[k]=w/X.length;return mu});st.it++}
 const g=resp(),ll=P.sum(X.map(x=>Math.log(P.sum(st.m.map((m,k)=>st.pi[k]*N(x,m,st.S[k])))+1e-300)));
 P.plot(el,[P.S(X.map(x=>x[0]),X.map(x=>x[1]),'',g.map(r=>PAL[r.indexOf(Math.max(...r))]),{marker:{size:7,opacity:g.map(r=>.25+.75*Math.max(...r))}}),...st.m.map((m,k)=>{const [ex,ey]=ell(m,st.S[k]);return P.L(ex,ey,'',PAL[k],{line:{width:2.5}})})],{showlegend:false,xaxis:{scaleanchor:'y',range:[-5.5,5]},yaxis:{range:[-6,4.5]}});
 info.innerHTML=P.kv([['EM iterations',st.it],['log-likelihood',P.f(ll,1),1],['weights',st.pi.map(p=>P.f(p)).join(', ')]]);
},{h:420})}},

{id:'pca',m:'unsup',t:'Principal component analysis (PCA)',
why:R`PCA finds new axes, the <b>principal components</b>, pointing along the directions where the data varies most. Keep the first few and drop the rest: you reduce many columns to a handful while losing as little information as possible. The components are eigenvectors of the covariance matrix; their eigenvalues are the variance each one explains.`,
ex:R`<p>A survey has 100 questions, but answers cluster around a few underlying attitudes. PCA turns 100 columns into, say, 3 components that explain 80% of the variation, easy to plot and to feed into a model.</p>`,
steps:[R`Data: x = 1..5, y = 2, 4, 5, 4, 5. Centre each column by subtracting its mean.`,R`Covariance matrix: \(\Sigma=\begin{bmatrix}2.5&1.5\\1.5&1.5\end{bmatrix}\).`,R`Eigenvalues: trace 4, determinant 1.5 → \(\lambda=2\pm\sqrt{2.5}=3.58,\ 0.42\).`,R`PC1 explains \(3.58/4=89.5\%\) of the variance. Its direction is \((0.81,\ 0.59)\).`,R`Project each centred point onto PC1 (a dot product) to get a single number per point: 2D → 1D with 89.5% of the variance kept.`,R`Standardise features first if they are in different units, or the biggest-unit feature dominates PC1.`],
f:[R`\Sigma=\frac{1}{n-1}X_c^TX_c\qquad \Sigma v_k=\lambda_kv_k\qquad \text{explained}_k=\frac{\lambda_k}{\sum_j\lambda_j}\qquad Z=X_cV_{[:,1..k]}`],
code:R`from sklearn.decomposition import PCA
pca = PCA(n_components=2).fit(X_scaled)
print(pca.explained_variance_ratio_)
Z = pca.transform(X_scaled)`,
note:'Left: a 3D cloud with its three principal axes (longest = PC1). Right: the same data projected onto PC1 and PC2. Flatten the cloud and PC3 carries almost nothing, so 2D loses little.',
viz(box,P){P.ctl(box,[{k:'s2',l:'Spread along 2nd direction',min:.1,max:3,step:.1,v:1.2},{k:'s3',l:'Spread along 3rd direction',min:.05,max:3,step:.05,v:.3}],(v,[a,b],info)=>{
 const r=P.rng(3),R0=[[.7,.5,.5],[-.6,.8,-.1],[-.4,-.3,.85]].map(u=>{const n=Math.hypot(...u);return u.map(x=>x/n)}),X=P.range(300).map(()=>{const z=[3*P.randn(r),v.s2*P.randn(r),v.s3*P.randn(r)];return[0,1,2].map(j=>z[0]*R0[0][j]+z[1]*R0[1][j]+z[2]*R0[2][j])});
 const m=[0,1,2].map(j=>P.mean(X.map(x=>x[j]))),Xc=X.map(x=>x.map((t,j)=>t-m[j])),S=[0,1,2].map(i=>[0,1,2].map(j=>P.sum(Xc.map(x=>x[i]*x[j]))/(X.length-1)));
 let A=S.map(r=>r.slice());const vecs=[],vals=[];for(let k=0;k<3;k++){let u=[1,.3,.2].map((t,i)=>t+i*k);for(let it=0;it<300;it++){const w=A.map(r=>P.sum(r.map((t,j)=>t*u[j]))),n=Math.hypot(...w)||1;u=w.map(t=>t/n)}const l=P.sum(u.map((t,i)=>t*P.sum(A[i].map((s,j)=>s*u[j]))));vecs.push(u);vals.push(l);A=A.map((r,i)=>r.map((t,j)=>t-l*u[i]*u[j]))}
 const tot=P.sum(vals),Z=Xc.map(x=>[P.sum(x.map((t,j)=>t*vecs[0][j])),P.sum(x.map((t,j)=>t*vecs[1][j]))]);
 P.plot(a,[{type:'scatter3d',mode:'markers',x:X.map(x=>x[0]),y:X.map(x=>x[1]),z:X.map(x=>x[2]),marker:{size:2.5,color:C.dusk}},...vecs.map((u,k)=>{const L=2*Math.sqrt(Math.max(vals[k],0));return{type:'scatter3d',mode:'lines',x:[m[0]-L*u[0],m[0]+L*u[0]],y:[m[1]-L*u[1],m[1]+L*u[1]],z:[m[2]-L*u[2],m[2]+L*u[2]],line:{color:[C.rose,C.teal,C.sun][k],width:8}}})],{showlegend:false,scene:{aspectmode:'data',camera:{eye:{x:1.4,y:-1.4,z:.9}}}});
 P.plot(b,[P.S(Z.map(z=>z[0]),Z.map(z=>z[1]),'',C.rose,{marker:{size:5,opacity:.7}})],{showlegend:false,xaxis:{title:'PC1',scaleanchor:'y'},yaxis:{title:'PC2'}});
 info.innerHTML=P.kv(vals.map((l,k)=>['PC'+(k+1)+' explains',P.f(100*l/tot,1)+'%',k===0]).concat([['kept by 2D view',P.f(100*(vals[0]+vals[1])/tot,1)+'%']]));
},{n:2,h:380})}},

{id:'tsne-umap',m:'unsup',t:'t-SNE and UMAP',
why:R`t-SNE and UMAP squeeze high-dimensional data into 2D so that points that were neighbours stay neighbours. PCA keeps straight-line structure; these keep local neighbourhoods, so tangled clusters often pop apart. Read them with care: gaps between clusters and cluster sizes in the picture do not mean much, and results change with the settings.`,
ex:R`<p>Handwritten digits are 784-pixel vectors. In a t-SNE map the ten digits form ten islands, with 4s and 9s sitting close together because people write them similarly.</p>`,
steps:[R`In high dimensions, turn distances into neighbour probabilities \(p_{ij}\) with a Gaussian around each point. Its width is set so each point has about "perplexity" effective neighbours.`,R`Scatter the points randomly in 2D.`,R`In 2D, compute similarities \(q_{ij}\) with a heavy-tailed Student-t curve. The heavy tail lets far-apart clusters spread out instead of crowding.`,R`Move the 2D points by gradient descent to make \(q\) match \(p\) (minimise KL divergence).`,R`UMAP follows the same spirit with a graph-based method: faster, and it keeps a bit more global structure.`],
f:[R`\text{KL}(P\|Q)=\sum_{i\neq j}p_{ij}\log\frac{p_{ij}}{q_{ij}}\qquad q_{ij}=\frac{(1+\|y_i-y_j\|^2)^{-1}}{\sum_{k\neq l}(1+\|y_k-y_l\|^2)^{-1}}`],
code:R`from sklearn.manifold import TSNE
import umap
Y = TSNE(n_components=2, perplexity=30).fit_transform(X)
Y2 = umap.UMAP(n_neighbors=15).fit_transform(X)`,
note:'Four groups of points in 10 dimensions (sample data). Left: the first two raw dimensions, where the groups overlap. Right: t-SNE running live in your browser.',
viz(box,P){const r=P.rng(4),D=10,n=120,cen=P.range(4).map(()=>P.range(D).map(j=>j<2?0:4*P.randn(r))),lab=P.range(n).map(i=>i%4),X=lab.map(k=>cen[k].map(c=>c+P.randn(r)));let Y,Pm,gains,upd,it=0;
const init=perp=>{const dist=X.map(a=>X.map(b=>P.sum(a.map((t,j)=>(t-b[j])**2))));Pm=dist.map((row,i)=>{let lo=1e-4,hi=1e4,beta=1,p;for(let s=0;s<50;s++){p=row.map((d,j)=>j===i?0:Math.exp(-d*beta));const sp=P.sum(p)||1e-12,H=Math.log(sp)+beta*P.sum(p.map((q,j)=>q*row[j]))/sp;if(H>Math.log(perp)){lo=beta;beta=hi>=1e4?beta*2:(beta+hi)/2}else{hi=beta;beta=(lo+beta)/2}}const sp=P.sum(p);return p.map(q=>q/sp)});Pm=Pm.map((row,i)=>row.map((p,j)=>(p+Pm[j][i])/(2*n)));const g=P.rng(9);Y=P.range(n).map(()=>[1e-2*P.randn(g),1e-2*P.randn(g)]);upd=Y.map(()=>[0,0]);gains=Y.map(()=>[1,1]);it=0};
const step=()=>{const ex=it<60?4:1,num=Y.map(a=>Y.map(b=>1/(1+(a[0]-b[0])**2+(a[1]-b[1])**2)));let Z=0;num.forEach((row,i)=>row.forEach((q,j)=>{if(i!==j)Z+=q}));const mom=it<60?.5:.8;
 Y.forEach((y,i)=>{let g0=0,g1=0;for(let j=0;j<n;j++){if(i===j)continue;const m=(ex*Pm[i][j]-num[i][j]/Z)*num[i][j];g0+=4*m*(y[0]-Y[j][0]);g1+=4*m*(y[1]-Y[j][1])}[g0,g1].forEach((g,d)=>{gains[i][d]=Math.sign(g)!==Math.sign(upd[i][d])?gains[i][d]+.2:Math.max(.01,gains[i][d]*.8);upd[i][d]=mom*upd[i][d]-100*gains[i][d]*g})});Y.forEach((y,i)=>{y[0]+=upd[i][0];y[1]+=upd[i][1]});it++};
let ctlr;ctlr=P.ctl(box,[{k:'perp',l:'Perplexity',min:3,max:40,v:15},{btn:'Run t-SNE',k:'run',pri:1}],(v,[a,b],info,ev)=>{
 if(ev==='init'||ev==='perp')init(v.perp);
 const draw=()=>{P.plot(b,[P.S(Y.map(y=>y[0]),Y.map(y=>y[1]),'',lab.map(k=>PAL[k]),{marker:{size:7}})],{showlegend:false,title:{text:'t-SNE map, iteration '+it,font:{size:13}}});info.innerHTML=P.kv([['iterations',it,1],['perplexity',v.perp]])};
 if(ev==='init')P.plot(a,[P.S(X.map(x=>x[0]),X.map(x=>x[1]),'',lab.map(k=>PAL[k]),{marker:{size:7}})],{showlegend:false,title:{text:'raw dimensions 1 and 2',font:{size:13}}});
 if(ev==='run'){P.stop();let k=0;P.every(()=>{for(let s=0;s<5;s++)step();draw();if(++k>=60)P.stop()},30)}else draw();
},{n:2,h:340})}},

{id:'anomaly-detection',m:'unsup',t:'Anomaly detection',
why:R`Anomaly detection learns what normal looks like and flags whatever does not fit. Simple version: fit a Gaussian to normal data and flag points with low probability, or with a large <b>Mahalanobis distance</b>, a distance that accounts for the spread and correlation of the data. Other tools: Isolation Forest, Local Outlier Factor, and autoencoder reconstruction error.`,
ex:R`<p>Server monitoring: CPU and memory usually rise together. A server at 90% CPU but 10% memory is unusual even though neither number is extreme on its own. Mahalanobis distance catches it; checking each metric separately does not.</p>`,
steps:[R`Fit the mean vector \(\mu\) and covariance \(\Sigma\) on normal history.`,R`For a new point, compute \(D_M=\sqrt{(x-\mu)^T\Sigma^{-1}(x-\mu)}\).`,R`In 1D this is just \(|x-\mu|/\sigma\): a z-score. With correlation, the ellipse of equal distance is tilted along the data.`,R`Flag if \(D_M\) exceeds a threshold, say 3.`,R`Tune the threshold on a few labelled incidents: lower catches more anomalies but raises more false alarms.`],
f:[R`D_M(x)=\sqrt{(x-\mu)^T\Sigma^{-1}(x-\mu)}`],
code:R`from sklearn.ensemble import IsolationForest
from sklearn.covariance import EllipticEnvelope
iso = IsolationForest(contamination=0.02).fit(X)
flags = iso.predict(X) == -1`,
viz(box,P){const r=P.rng(2),X=[],lab=[];for(let i=0;i<300;i++){const u=P.randn(r);X.push([50+15*u,55+14*(.85*u+.53*P.randn(r))]);lab.push(0)}[[85,25],[20,80],[70,30],[95,98],[30,65],[60,90]].forEach(p=>{X.push(p);lab.push(1)});
const nm=X.filter((_,i)=>!lab[i]),mx=P.mean(nm.map(p=>p[0])),my=P.mean(nm.map(p=>p[1])),a=P.vr(nm.map(p=>p[0]),1),d=P.vr(nm.map(p=>p[1]),1),b=P.sum(nm.map(p=>(p[0]-mx)*(p[1]-my)))/(nm.length-1),det=a*d-b*b,DM=p=>{const dx=p[0]-mx,dy=p[1]-my;return Math.sqrt((d*dx*dx-2*b*dx*dy+a*dy*dy)/det)};
P.ctl(box,[{k:'t',l:'Threshold (Mahalanobis distance)',min:1,max:5,step:.1,v:3}],(v,el,info)=>{
 const fl=X.map(p=>DM(p)>v.t),[ex,ey]=ell([mx,my],[[a,b],[b,d]],v.t),caught=X.filter((_,i)=>fl[i]&&lab[i]).length,fa=X.filter((_,i)=>fl[i]&&!lab[i]).length;
 P.plot(el,[P.L(ex,ey,'boundary',C.sun,{line:{dash:'dash'}}),P.S(X.map(p=>p[0]),X.map(p=>p[1]),'',fl.map(f=>f?C.rose:C.teal),{marker:{size:lab.map(l=>l?12:6),symbol:lab.map(l=>l?'diamond':'circle')}})],{showlegend:false,xaxis:{title:'CPU %',range:[0,110]},yaxis:{title:'memory %',range:[0,110]}});
 info.innerHTML=P.kv([['real anomalies caught',caught+' / 6',1],['false alarms',fa],['flagged total',P.sum(fl)]]);
},{h:400})}},

{id:'association-rules',m:'unsup',t:'Association rules (market basket)',
why:R`Association rules find items that are bought together: "if bread, then butter". <b>Support</b> is how often an itemset appears. <b>Confidence</b> is how often the rule holds when its left side is present: \(P(B\mid A)\). <b>Lift</b> compares that with how common B is anyway; above 1 means a real association. The Apriori algorithm speeds the search by pruning: any subset of a frequent itemset must itself be frequent.`,
ex:R`<p>A grocery store finds that people who buy tea often buy biscuits (lift 2.1), so it shelves them together and bundles them in offers.</p>`,
steps:[R`10 baskets: bread in 6, butter in 5, both in 4.`,R`Support(bread, butter) = 4 / 10 = 0.4.`,R`Confidence(bread → butter) = 4 / 6 = 0.67.`,R`Lift = 0.67 / P(butter) = 0.67 / 0.5 = 1.33. Bread buyers are 33% more likely than average to buy butter.`,R`Set minimum support and confidence to keep only rules frequent and reliable enough to act on; rank them by lift.`],
f:[R`\text{supp}(A)=\frac{\#\text{baskets with }A}{N}\quad \text{conf}(A\to B)=\frac{\text{supp}(A\cup B)}{\text{supp}(A)}\quad \text{lift}=\frac{\text{conf}(A\to B)}{\text{supp}(B)}`],
code:R`from mlxtend.frequent_patterns import apriori, association_rules
freq = apriori(onehot_baskets, min_support=0.05, use_colnames=True)
rules = association_rules(freq, metric="lift", min_threshold=1.2)`,
note:'500 sample baskets generated with a few built-in pairings. Each dot is a rule; bigger and rosier means higher lift.',
viz(box,P){const items=['bread','butter','milk','eggs','tea','biscuits','rice','dal'],r=P.rng(3),B=P.range(500).map(()=>{const s=new Set();items.forEach(it=>{if(r()<.18)s.add(it)});if(s.has('bread')&&r()<.55)s.add('butter');if(s.has('tea')&&r()<.5)s.add('biscuits');if(s.has('rice')&&r()<.6)s.add('dal');if(r()<.35)s.add('milk');return s});
const sup=(...a)=>B.filter(s=>a.every(x=>s.has(x))).length/B.length,rules=[];items.forEach(a=>items.forEach(b=>{if(a===b)return;const sab=sup(a,b);if(!sab)return;const c=sab/sup(a);rules.push({a,b,s:sab,c,l:c/sup(b)})}));
P.ctl(box,[{k:'ms',l:'Min support',min:.01,max:.15,step:.005,v:.03},{k:'mc',l:'Min confidence',min:.05,max:.8,step:.05,v:.3}],(v,el,info)=>{
 const k=rules.filter(x=>x.s>=v.ms&&x.c>=v.mc).sort((x,y)=>y.l-x.l);
 P.plot(el,[P.S(k.map(x=>x.s),k.map(x=>x.c),'',k.map(x=>x.l),{marker:{size:k.map(x=>8+6*x.l),color:k.map(x=>x.l),colorscale:CS,cmin:.5,cmax:3},text:k.map(x=>x.a+' → '+x.b),mode:'markers+text',textposition:'top center',textfont:{size:11,color:C.mut}})],{showlegend:false,xaxis:{title:'support',range:[0,.2]},yaxis:{title:'confidence',range:[0,1]}});
 info.innerHTML=k.length?P.kv([['rules kept',k.length],['top rule',k[0].a+' → '+k[0].b,1],['its lift',P.f(k[0].l,2)],['its confidence',P.f(k[0].c,2)]]):P.kv([['rules kept',0]]);
},{h:400})}},

{id:'recommender-systems',m:'unsup',t:'Recommender systems and matrix factorisation',
why:R`A ratings table of users × items is mostly empty: nobody has watched everything. <b>Collaborative filtering</b> fills the gaps using people with similar taste. <b>Matrix factorisation</b> learns a short vector for each user and each item so that their dot product approximates the rating; the hidden dimensions often turn out to mean something, like "action-heavy" or "romantic".`,
ex:R`<p>The Netflix Prize (2006–2009) offered $1 million for a 10% better rating predictor; matrix factorisation was at the heart of the winning methods. A user vector (1.2, 0.1) means "loves action, indifferent to romance"; an action film (4, 0.5) gets a predicted rating of 1.2 × 4 + 0.1 × 0.5 = 4.85.</p>`,
steps:[R`Pick the number of hidden factors k (e.g. 2). Start user vectors \(u\) and item vectors \(v\) small and random.`,R`For each known rating r: error \(e=r-u\cdot v\).`,R`Nudge both: \(u\leftarrow u+\eta(e\,v-\lambda u)\), \(v\leftarrow v+\eta(e\,u-\lambda v)\).`,R`Loop over all known ratings for several epochs.`,R`Predict any empty cell as \(u\cdot v\). Recommend the highest predicted items the user has not seen.`],
f:[R`\min_{U,V}\sum_{(i,j)\in\text{known}}(r_{ij}-u_i\cdot v_j)^2+\lambda\big(\|u_i\|^2+\|v_j\|^2\big)`],
code:R`from surprise import SVD, Dataset
data = Dataset.load_builtin("ml-100k")
algo = SVD(n_factors=50).fit(data.build_full_trainset())
print(algo.predict(uid="196", iid="302").est)`,
note:'Sample ratings for 10 users and 10 films, generated from two hidden tastes. Left: what is known (dark = unknown). Right: the model’s full matrix. The error is measured only on hidden cells.',
viz(box,P){const r=P.rng(5),U0=P.range(10).map(()=>[r()*1.6,r()*1.6]),V0=P.range(10).map(()=>[r()*2.4,r()*2.4]),Rt=U0.map(u=>V0.map(v=>Math.min(5,Math.max(1,1+u[0]*v[0]+u[1]*v[1]+.2*P.randn(r))))),known=Rt.map(row=>row.map(()=>r()<.55));
const users=P.range(10).map(i=>'user '+(i+1)),films=P.range(10).map(i=>'film '+(i+1));
P.ctl(box,[{k:'k',l:'Hidden factors k',min:1,max:5,v:2},{k:'ep',l:'Training epochs',min:0,max:300,step:10,v:100}],(v,[a,b],info)=>{
 const g=P.rng(1),U=P.range(10).map(()=>P.range(v.k).map(()=>.5+.1*P.randn(g))),V=P.range(10).map(()=>P.range(v.k).map(()=>.5+.1*P.randn(g))),dot=(x,y)=>P.sum(x.map((t,i)=>t*y[i]));
 for(let e=0;e<v.ep;e++)for(let i=0;i<10;i++)for(let j=0;j<10;j++)if(known[i][j]){const err=Rt[i][j]-1-dot(U[i],V[j]);for(let f=0;f<v.k;f++){const u=U[i][f];U[i][f]+=.03*(err*V[j][f]-.02*u);V[j][f]+=.03*(err*u-.02*V[j][f])}}
 const Pr=U.map(u=>V.map(w=>Math.min(5,Math.max(1,1+dot(u,w))))),hid=[];Rt.forEach((row,i)=>row.forEach((t,j)=>{if(!known[i][j])hid.push((t-Pr[i][j])**2)}));
 P.plot(a,[{type:'heatmap',z:Rt.map((row,i)=>row.map((t,j)=>known[i][j]?t:null)),x:films,y:users,colorscale:CS,zmin:1,zmax:5,showscale:false,xgap:2,ygap:2,text:Rt.map((row,i)=>row.map((t,j)=>known[i][j]?t.toFixed(1):'')),texttemplate:'%{text}',textfont:{size:11,color:'#fff'}}],{yaxis:{autorange:'reversed'},title:{text:'known ratings',font:{size:13}},margin:{l:60,r:6,t:30,b:50}});
 P.plot(b,[{type:'heatmap',z:Pr,x:films,y:users,colorscale:CS,zmin:1,zmax:5,showscale:false,xgap:2,ygap:2,text:Pr.map((row,i)=>row.map((t,j)=>(known[i][j]?'':'·')+t.toFixed(1))),texttemplate:'%{text}',textfont:{size:11,color:'#fff'}}],{yaxis:{autorange:'reversed'},title:{text:'predicted (· = was hidden)',font:{size:13}},margin:{l:60,r:6,t:30,b:50}});
 info.innerHTML=P.kv([['error on hidden cells (RMSE)',P.f(Math.sqrt(P.mean(hid)),3),1],['hidden cells',hid.length]]);
},{n:2,h:360})}}
);
}
