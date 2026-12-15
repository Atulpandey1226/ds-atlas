{
const sq={xaxis:{range:[-8,8],scaleanchor:'y',dtick:2},yaxis:{range:[-8,8],dtick:2},showlegend:false};
const grid=(A,n=4)=>{const x=[],y=[];for(let i=-n;i<=n;i++){for(const [p,q] of [[[i,-n],[i,n]],[[-n,i],[n,i]]]){const a=[A[0]*p[0]+A[1]*p[1],A[2]*p[0]+A[3]*p[1]],b=[A[0]*q[0]+A[1]*q[1],A[2]*q[0]+A[3]*q[1]];x.push(a[0],b[0],null);y.push(a[1],b[1],null)}}return[x,y]};
const msl=(a,b,c,d)=>[{k:'a',l:'a (top left)',min:-3,max:3,step:.1,v:a},{k:'b',l:'b (top right)',min:-3,max:3,step:.1,v:b},{k:'c',l:'c (bottom left)',min:-3,max:3,step:.1,v:c},{k:'d',l:'d (bottom right)',min:-3,max:3,step:.1,v:d}];

T.push(
{id:'vectors',m:'math',t:'Vectors',
why:R`A vector is an arrow: a size and a direction. In data science every row of a table is a vector. A house with 3 bedrooms, 120 m² and 10 years old is the point \((3, 120, 10)\) in 3D space, and "similar houses" literally means "nearby points".`,
ex:R`<p>You walk 3 km east and 4 km north. Your displacement is the vector \(a=(3,4)\), and the straight-line distance from home is its length, 5 km.</p><p>A friend then walks \(b=(1,2)\). Together you have moved \(a+b=(4,6)\): walk one arrow, then the other, tip to tail.</p>`,
steps:[R`Write the vectors as lists of components: \(a=(3,4)\), \(b=(1,2)\).`,R`Add component by component: \(a+b=(3+1,\;4+2)=(4,6)\).`,R`Multiply by a number (a scalar) to stretch: \(2a=(6,8)\). Same direction, twice as long.`,R`Length (the L2 norm) uses Pythagoras: \(\|a\|=\sqrt{3^2+4^2}=\sqrt{25}=5\).`,R`Divide by the length to get a unit vector that keeps only the direction: \(a/\|a\|=(0.6,\,0.8)\), whose length is 1.`],
f:[R`a+b=(a_1+b_1,\dots,a_n+b_n)\qquad \|a\|=\sqrt{a_1^2+a_2^2+\dots+a_n^2}`],
code:R`import numpy as np
a, b = np.array([3, 4]), np.array([1, 2])
print(a + b, 2 * a)        # [4 6] [6 8]
print(np.linalg.norm(a))   # 5.0`,
note:'Rose is a, teal is b, yellow is their sum. The dotted lines show the parallelogram: going a then b lands in the same place as b then a.',
viz(box,P){P.ctl(box,[{k:'ax',l:'a, x part',min:-5,max:5,step:.5,v:3},{k:'ay',l:'a, y part',min:-5,max:5,step:.5,v:4},{k:'bx',l:'b, x part',min:-5,max:5,step:.5,v:1},{k:'by',l:'b, y part',min:-5,max:5,step:.5,v:2}],(v,el,info)=>{
 const s=[v.ax+v.bx,v.ay+v.by];
 P.plot(el,[P.L([v.ax,s[0],v.bx],[v.ay,s[1],v.by],'',C.dusk,{line:{dash:'dot',width:1.5}}),P.S([0],[0],'',C.ink)],{...sq,xaxis:{range:[-10,10],scaleanchor:'y'},yaxis:{range:[-10,10]},annotations:[P.arrow(0,0,v.ax,v.ay,C.rose,'a'),P.arrow(0,0,v.bx,v.by,C.teal,'b'),P.arrow(0,0,s[0],s[1],C.sun,'a+b')]});
 info.innerHTML=P.kv([['a + b',`(${s[0]}, ${s[1]})`,1],['length of a',P.f(Math.hypot(v.ax,v.ay))],['length of b',P.f(Math.hypot(v.bx,v.by))],['length of a + b',P.f(Math.hypot(...s))]]);
})}},

{id:'dot-product',m:'math',t:'Dot product and cosine similarity',
why:R`The dot product measures how much two vectors point the same way: multiply matching components and add them up. Divide by both lengths and you get the <b>cosine similarity</b>, a score from −1 (opposite) through 0 (unrelated) to 1 (same direction). Search engines, recommenders and word embeddings all compare things this way.`,
ex:R`<p>Movie taste as (action, romance) ratings. You: \((5,1)\). Friend A: \((4,2)\). Friend B: \((1,5)\).</p><p>cos(you, A) = 0.965 and cos(you, B) = 0.385. A is your taste twin, so a recommender would suggest A's favourite films to you.</p>`,
steps:[R`Take \(a=(5,1)\) and \(b=(4,2)\).`,R`Multiply matching components: \(5\times4=20\) and \(1\times2=2\).`,R`Add them: \(a\cdot b=22\).`,R`Find the lengths: \(\|a\|=\sqrt{26}\approx5.10\) and \(\|b\|=\sqrt{20}\approx4.47\).`,R`Cosine: \(22/(5.10\times4.47)\approx0.965\), so the angle is \(\arccos(0.965)\approx15^\circ\).`,R`Projection of \(b\) onto \(a\) (the "shadow" of b on a): \(\frac{a\cdot b}{\|a\|^2}a=\frac{22}{26}(5,1)=(4.23,\,0.85)\).`],
f:[R`a\cdot b=\sum_i a_ib_i=\|a\|\,\|b\|\cos\theta\qquad \cos\theta=\frac{a\cdot b}{\|a\|\,\|b\|}`],
code:R`import numpy as np
a, b = np.array([5, 1]), np.array([4, 2])
cos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
print(a @ b, round(cos, 3))   # 22 0.965`,
note:'The dotted yellow segment is the shadow (projection) of b on a. When b is at 90° the shadow vanishes and the dot product is 0.',
viz(box,P){P.ctl(box,[{k:'ta',l:'Angle of a (°)',min:0,max:360,v:15},{k:'tb',l:'Angle of b (°)',min:0,max:360,v:40},{k:'lb',l:'Length of b',min:1,max:7,step:.5,v:5}],(v,el,info)=>{
 const r=Math.PI/180,a=[5*Math.cos(v.ta*r),5*Math.sin(v.ta*r)],b=[v.lb*Math.cos(v.tb*r),v.lb*Math.sin(v.tb*r)];
 const d=a[0]*b[0]+a[1]*b[1],k=d/25,p=[k*a[0],k*a[1]],cos=d/(5*v.lb);
 P.plot(el,[P.L([b[0],p[0]],[b[1],p[1]],'',C.dusk,{line:{dash:'dot',width:1.5}}),P.L([0,p[0]],[0,p[1]],'',C.sun,{line:{width:6}})],{...sq,annotations:[P.arrow(0,0,a[0],a[1],C.rose,'a'),P.arrow(0,0,b[0],b[1],C.teal,'b')]});
 info.innerHTML=P.kv([['a · b',P.f(d,1),1],['cosine similarity',P.f(cos,3)],['angle',P.f(Math.acos(Math.max(-1,Math.min(1,cos)))/r,0)+'°']]);
})}},

{id:'matrix-transform',m:'math',t:'Matrices as transformations',
why:R`A matrix is a machine that moves every point of space at once. It can stretch, rotate, shear or flip, but it always keeps grid lines straight and evenly spaced. Read its columns as "where the arrow \((1,0)\) lands" and "where \((0,1)\) lands". A neural network layer is one of these machines followed by a bend.`,
ex:R`<p>Photo editing. Making an image twice as wide is the matrix \(\begin{bmatrix}2&0\\0&1\end{bmatrix}\). Rotating it 90° is \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\). Your phone applies these to millions of pixel coordinates.</p>`,
steps:[R`Take \(A=\begin{bmatrix}2&1\\0&1\end{bmatrix}\) and the point \((1,1)\).`,R`New x = first row · point = \(2\cdot1+1\cdot1=3\).`,R`New y = second row · point = \(0\cdot1+1\cdot1=1\). So \((1,1)\mapsto(3,1)\).`,R`Columns are the images of the basis arrows: \((1,0)\mapsto(2,0)\) and \((0,1)\mapsto(1,1)\).`,R`Determinant \(=ad-bc=2\cdot1-1\cdot0=2\): every area doubles. The pink square of area 1 becomes area 2.`,R`If the determinant is 0, space is squashed onto a line: information is lost and the matrix has no inverse. A negative determinant means space was flipped.`],
f:[R`\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}ax+by\\cx+dy\end{bmatrix}\qquad \det A=ad-bc`],
code:R`import numpy as np
A = np.array([[2, 1], [0, 1]])
print(A @ np.array([1, 1]))   # [3 1]
print(np.linalg.det(A))       # 2.0`,
note:'The grey grid is the transformed plane, the pink shape is where the unit square lands, and the arrows are the two columns of the matrix.',
viz(box,P){P.ctl(box,msl(2,1,0,1),(v,el,info)=>{
 const A=[v.a,v.b,v.c,v.d],[gx,gy]=grid(A),det=v.a*v.d-v.b*v.c;
 const sx=[0,v.a,v.a+v.b,v.b,0],sy=[0,v.c,v.c+v.d,v.d,0];
 P.plot(el,[P.L(gx,gy,'',C.dusk,{line:{width:1}}),P.L(sx,sy,'',C.rose,{fill:'toself',fillcolor:'rgba(255,143,163,.3)'})],{...sq,annotations:[P.arrow(0,0,v.a,v.c,C.sun,'col 1'),P.arrow(0,0,v.b,v.d,C.teal,'col 2')]});
 info.innerHTML=P.kv([['determinant (area scale)',P.f(det),1],['(1, 1) goes to',`(${P.f(v.a+v.b,1)}, ${P.f(v.c+v.d,1)})`],['',Math.abs(det)<.05?'space collapses to a line':det<0?'space is flipped':'orientation kept']]);
})}},

{id:'matrix-multiplication',m:'math',t:'Matrix multiplication',
why:R`Multiplying two matrices means doing one transformation and then the other. Each entry of the product is a dot product: a row of the first matrix with a column of the second. Because "rotate then stretch" is not the same as "stretch then rotate", the order matters: \(AB\neq BA\) in general.`,
ex:R`<p>A café sells tea, cake and juice. Quantities sold (rows Monday, Tuesday): \(Q=\begin{bmatrix}2&1&0\\1&0&3\end{bmatrix}\). Price and cost of each item: \(M=\begin{bmatrix}20&8\\50&30\\40&25\end{bmatrix}\).</p><p>\(QM=\begin{bmatrix}90&46\\140&83\end{bmatrix}\) gives each day's revenue and cost in one shot.</p>`,
steps:[R`Check shapes: \((2\times3)(3\times2)\to(2\times2)\). The inner sizes (3 and 3) must match.`,R`Monday revenue = Monday row · price column = \(2\cdot20+1\cdot50+0\cdot40=90\).`,R`Monday cost = \(2\cdot8+1\cdot30+0\cdot25=46\).`,R`Tuesday revenue = \(1\cdot20+0\cdot50+3\cdot40=140\); Tuesday cost = \(8+0+75=83\).`,R`Profit is then just revenue − cost per row: 44 on Monday, 57 on Tuesday.`,R`In the chart, rotating then stretching (rose) gives a different shape than stretching then rotating (teal): the order of multiplication changes the answer.`],
f:[R`(AB)_{ij}=\sum_k A_{ik}B_{kj}\qquad (m\times n)(n\times p)\to(m\times p)`],
code:R`import numpy as np
Q = np.array([[2, 1, 0], [1, 0, 3]])
M = np.array([[20, 8], [50, 30], [40, 25]])
print(Q @ M)   # [[ 90  46] [140  83]]`,
viz(box,P){P.ctl(box,[{k:'th',l:'Rotate R (°)',min:0,max:180,v:45},{k:'s',l:'Stretch S along x',min:.3,max:3,step:.1,v:2}],(v,el,info)=>{
 const F=[[0,0],[0,3],[2,3],[2,2.4],[.6,2.4],[.6,1.7],[1.6,1.7],[1.6,1.1],[.6,1.1],[.6,0],[0,0]],t=v.th*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
 const Rm=p=>[c*p[0]-s*p[1],s*p[0]+c*p[1]],Sm=p=>[v.s*p[0],p[1]];
 const tr=(pts,n,col)=>P.L(pts.map(p=>p[0]),pts.map(p=>p[1]),n,col,{fill:'toself',fillcolor:col+'44'});
 P.plot(el,[tr(F,'original',C.dusk),tr(F.map(p=>Rm(Sm(p))),'R·S: stretch, then rotate',C.rose),tr(F.map(p=>Sm(Rm(p))),'S·R: rotate, then stretch',C.teal)],{xaxis:{range:[-7,7],scaleanchor:'y'},yaxis:{range:[-1,6]}});
 info.innerHTML=P.kv([['same result?',Math.abs(s)<1e-9||Math.abs(v.s-1)<1e-9?'yes':'no, order matters',1]]);
})}},

{id:'eigenvectors',m:'math',t:'Eigenvectors and eigenvalues',
why:R`When a matrix acts on space, most arrows get knocked off their direction. <b>Eigenvectors</b> are the special directions that only get stretched or shrunk, never turned. The stretch factor is the <b>eigenvalue</b>. PCA, Google's PageRank and the stability of dynamic systems are all eigen-problems.`,
ex:R`<p>Pull a rubber sheet along its diagonal. Arrows drawn along that diagonal stay on it, just longer: that diagonal is an eigenvector. In PCA, the eigenvectors of the covariance matrix are the directions in which your data spreads the most.</p>`,
steps:[R`Take \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\). We want \(Av=\lambda v\), i.e. \((A-\lambda I)v=0\) with \(v\neq0\).`,R`That needs \(\det(A-\lambda I)=0\): \((2-\lambda)^2-1=0\Rightarrow\lambda^2-4\lambda+3=0\).`,R`Solve: \(\lambda=3\) or \(\lambda=1\).`,R`For \(\lambda=3\): \(\begin{bmatrix}-1&1\\1&-1\end{bmatrix}v=0\Rightarrow v=(1,1)\).`,R`For \(\lambda=1\): \(v=(1,-1)\).`,R`Check: \(A(1,1)=(3,3)=3\cdot(1,1)\). The direction is unchanged, only tripled.`],
f:[R`Av=\lambda v\qquad \det(A-\lambda I)=0\qquad \lambda^2-(\text{tr}A)\lambda+\det A=0`],
code:R`import numpy as np
vals, vecs = np.linalg.eig(np.array([[2, 1], [1, 2]]))
print(vals)   # [3. 1.]
print(vecs)   # columns ~ (0.71, 0.71) and (-0.71, 0.71)`,
note:'Each faint arrow from the unit circle points to where the matrix sends it. Along the yellow eigen-lines the arrows do not turn.',
viz(box,P){P.ctl(box,msl(2,1,1,2),(v,el,info)=>{
 const x=[],y=[],tr=v.a+v.d,det=v.a*v.d-v.b*v.c,disc=tr*tr-4*det;
 for(let i=0;i<24;i++){const t=i*Math.PI/12,p=[Math.cos(t),Math.sin(t)];x.push(p[0],v.a*p[0]+v.b*p[1],null);y.push(p[1],v.c*p[0]+v.d*p[1],null)}
 const cx=P.ls(0,2*Math.PI,80);const ann=[],tr2=[P.L(cx.map(Math.cos),cx.map(Math.sin),'',C.dusk,{line:{width:1}}),P.L(x,y,'',C.teal,{line:{width:1.2}}),P.L(cx.map(t=>v.a*Math.cos(t)+v.b*Math.sin(t)),cx.map(t=>v.c*Math.cos(t)+v.d*Math.sin(t)),'',C.rose,{line:{width:2}})];
 let txt;
 if(disc>=0){const ls=[(tr+Math.sqrt(disc))/2,(tr-Math.sqrt(disc))/2];txt=ls.map(l=>P.f(l));
  ls.forEach(l=>{let e=Math.abs(v.b)>1e-9?[v.b,l-v.a]:Math.abs(v.c)>1e-9?[l-v.d,v.c]:(Math.abs(l-v.a)<1e-9?[1,0]:[0,1]);const n=Math.hypot(...e);e=[e[0]/n,e[1]/n];tr2.push(P.L([-8*e[0],8*e[0]],[-8*e[1],8*e[1]],'',C.sun,{line:{dash:'dash',width:1.5}}))})}
 P.plot(el,tr2,{...sq,xaxis:{range:[-5,5],scaleanchor:'y'},yaxis:{range:[-5,5]}});
 info.innerHTML=disc>=0?P.kv([['eigenvalue 1',txt[0],1],['eigenvalue 2',txt[1],1],['trace = sum',P.f(tr)],['determinant = product',P.f(det)]]):P.kv([['eigenvalues','complex',1],['meaning','every arrow is rotated, so no real direction survives']]);
})}},

{id:'svd',m:'math',t:'Singular value decomposition (SVD)',
why:R`Any matrix, however messy, is three simple moves: a rotation, a stretch along the axes, and another rotation: \(A=U\Sigma V^T\). The stretch amounts (singular values) say how important each direction is. Keep only the largest ones and you get a compressed version of the data. PCA, recommender systems and image compression are SVD in disguise.`,
ex:R`<p>A 1000 × 1000 greyscale photo is a matrix of a million numbers. Keeping only its top 50 singular values and vectors needs \(50\times(1000+1000+1)=100{,}050\) numbers, about 10% of the space, and still looks like the photo.</p>`,
steps:[R`Take \(A=\begin{bmatrix}3&0\\4&5\end{bmatrix}\).`,R`Form \(A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}\).`,R`Its eigenvalues are 45 and 5, so the singular values are \(\sigma_1=\sqrt{45}\approx6.71\), \(\sigma_2=\sqrt5\approx2.24\).`,R`Eigenvectors of \(A^TA\) give \(V\): \(v_1=(1,1)/\sqrt2\), \(v_2=(1,-1)/\sqrt2\).`,R`Each \(u_i=Av_i/\sigma_i\): \(u_1=(3,9)/(\sqrt2\cdot6.71)\approx(0.32,0.95)\).`,R`Check: \(\sigma_1\sigma_2=\sqrt{225}=15=|\det A|\). The unit circle becomes an ellipse with half-axes 6.71 and 2.24.`],
f:[R`A=U\Sigma V^T\qquad A\approx\sum_{i=1}^{k}\sigma_i\,u_iv_i^T\ \ (\text{rank-}k\text{ approximation})`],
code:R`import numpy as np
U, s, Vt = np.linalg.svd(np.array([[3, 0], [4, 5]]))
print(s)   # [6.708 2.236]`,
note:'The unit circle (dusk) becomes the rose ellipse. The arrows are σ₁u₁ and σ₂u₂: the longest and shortest stretch directions.',
viz(box,P){P.ctl(box,msl(3,0,4,5).map(s=>({...s,min:-5,max:5})),(v,el,info)=>{
 const p=v.a*v.a+v.c*v.c,q=v.a*v.b+v.c*v.d,r=v.b*v.b+v.d*v.d,m=(p+r)/2,dd=Math.sqrt(((p-r)/2)**2+q*q);
 const ls=[m+dd,Math.max(m-dd,0)],ann=[];
 ls.forEach((l,i)=>{let e=Math.abs(q)>1e-9?[q,l-p]:(p>=r?(i?[0,1]:[1,0]):(i?[1,0]:[0,1]));const n=Math.hypot(...e)||1;e=[e[0]/n,e[1]/n];const u=[v.a*e[0]+v.b*e[1],v.c*e[0]+v.d*e[1]];ann.push(P.arrow(0,0,u[0],u[1],i?C.teal:C.sun,'σ'+(i+1)))});
 const t=P.ls(0,2*Math.PI,100);
 P.plot(el,[P.L(t.map(Math.cos),t.map(Math.sin),'',C.dusk),P.L(t.map(s=>v.a*Math.cos(s)+v.b*Math.sin(s)),t.map(s=>v.c*Math.cos(s)+v.d*Math.sin(s)),'',C.rose)],{...sq,annotations:ann});
 info.innerHTML=P.kv([['σ₁ (largest stretch)',P.f(Math.sqrt(ls[0])),1],['σ₂',P.f(Math.sqrt(ls[1])),1],['share of "energy" in σ₁',P.f(100*ls[0]/(ls[0]+ls[1]||1),0)+'%']]);
})}},

{id:'derivatives',m:'math',t:'Derivatives',
why:R`A derivative is the slope right now. Zoom in far enough on any smooth curve and it looks like a straight line; the derivative is that line's slope. In machine learning, the derivative of the error with respect to a weight says which way to nudge the weight, and how hard.`,
ex:R`<p>A car's position is \(s(t)=t^2\) metres. Between 3 s and 3.1 s it moves \(9.61-9=0.61\) m, an average of 6.1 m/s. Shrink the interval and the average closes in on 6 m/s: the derivative \(2t\) at \(t=3\), the speedometer reading.</p>`,
steps:[R`Take \(f(x)=x^3-3x\) at \(x=2\). Then \(f(2)=8-6=2\).`,R`Secant slope with step \(h=1\): \((f(3)-f(2))/1=(18-2)/1=16\).`,R`With \(h=0.1\): \(f(2.1)=2.961\), slope \(=(2.961-2)/0.1=9.61\).`,R`With \(h=0.01\): slope \(\approx9.06\). It is settling down.`,R`The limit as \(h\to0\) is the derivative. Using the power rule \(\frac{d}{dx}x^n=nx^{n-1}\): \(f'(x)=3x^2-3\), so \(f'(2)=9\).`,R`Where \(f'(x)=0\) (here \(x=\pm1\)) the curve is flat: a peak or a valley. Finding minima this way is the heart of optimisation.`],
f:[R`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\qquad \frac{d}{dx}x^n=nx^{n-1}`],
code:R`import sympy as sp
x = sp.symbols('x')
print(sp.diff(x**3 - 3*x, x))   # 3*x**2 - 3`,
note:'Shrink h and watch the yellow secant line turn into the rose tangent line.',
viz(box,P){P.ctl(box,[{k:'x',l:'Point x',min:-2.5,max:2.5,step:.1,v:2},{k:'h',l:'Step h',min:.01,max:2,step:.01,v:1}],(v,el,info)=>{
 const f=x=>x**3-3*x,xs=P.ls(-2.7,2.9,200),y0=f(v.x),m=3*v.x*v.x-3,ms=(f(v.x+v.h)-y0)/v.h,w=P.ls(v.x-1.5,v.x+1.5,2);
 P.plot(el,[P.L(xs,xs.map(f),'f(x)',C.dusk),P.L(w,w.map(x=>y0+ms*(x-v.x)),'secant',C.sun,{line:{dash:'dash'}}),P.L(w,w.map(x=>y0+m*(x-v.x)),'tangent',C.rose),P.S([v.x,v.x+v.h],[y0,f(v.x+v.h)],'',C.ink,{showlegend:false})],{yaxis:{range:[-6,12]}});
 info.innerHTML=P.kv([['secant slope',P.f(ms,3)],['true slope f′(x)',P.f(m,3),1],['gap',P.f(Math.abs(ms-m),3)]]);
})}},

{id:'gradient',m:'math',t:'Partial derivatives and the gradient',
why:R`When a function has many inputs, take the slope along each input separately while holding the others fixed: these are <b>partial derivatives</b>. Stack them into a vector and you have the <b>gradient</b>. It points in the steepest uphill direction; its negative is the fastest way down, which is exactly what training follows.`,
ex:R`<p>You stand on a hillside. Facing east the ground rises 2 m per 10 m; facing north it rises 6 m per 10 m. The gradient \((0.2,0.6)\) points mostly north and uphill. To descend fastest, walk the opposite way.</p>`,
steps:[R`Take \(f(x,y)=x^2+3y^2\).`,R`Partial in x (treat y as a constant): \(\partial f/\partial x=2x\).`,R`Partial in y: \(\partial f/\partial y=6y\).`,R`At \((1,1)\): \(\nabla f=(2,6)\), and \(f=4\).`,R`Step downhill with rate 0.1: \((1,1)-0.1(2,6)=(0.8,0.4)\).`,R`New value: \(0.64+0.48=1.12\), much lower than 4. Repeating this is gradient descent.`],
f:[R`\nabla f=\left(\frac{\partial f}{\partial x_1},\dots,\frac{\partial f}{\partial x_n}\right)\qquad x_{\text{new}}=x-\eta\nabla f(x)`],
code:R`import torch
p = torch.tensor([1., 1.], requires_grad=True)
f = p[0]**2 + 3*p[1]**2
f.backward()
print(p.grad)   # tensor([2., 6.])`,
note:'Left: the surface in 3D (drag to rotate). Right: the same function seen from above as contour lines; the rose arrow is the gradient, the teal arrow is the way down. The gradient is always perpendicular to the contour line.',
viz(box,P){const fs={bowl:[(x,y)=>x*x+3*y*y,(x,y)=>[2*x,6*y]],saddle:[(x,y)=>x*x-y*y,(x,y)=>[2*x,-2*y]],waves:[(x,y)=>3*Math.sin(x)*Math.cos(y),(x,y)=>[3*Math.cos(x)*Math.cos(y),-3*Math.sin(x)*Math.sin(y)]]};
P.ctl(box,[{k:'fn',l:'Surface',opt:[['bowl','Bowl  x² + 3y²'],['saddle','Saddle  x² − y²'],['waves','Waves  3 sin x cos y']]},{k:'x',l:'x',min:-2.5,max:2.5,step:.1,v:1},{k:'y',l:'y',min:-2.5,max:2.5,step:.1,v:1}],(v,[a,b],info)=>{
 const [f,g]=fs[v.fn],xs=P.ls(-3,3,50),z=xs.map(y=>xs.map(x=>f(x,y))),d=g(v.x,v.y),n=Math.hypot(...d)||1,k=.8/n,z0=f(v.x,v.y);
 P.plot(a,[{type:'surface',x:xs,y:xs,z,colorscale:CS,showscale:false,opacity:.9},{type:'scatter3d',mode:'markers',x:[v.x],y:[v.y],z:[z0],marker:{size:6,color:'#fff'}},{type:'scatter3d',mode:'lines',x:[v.x,v.x-d[0]*k],y:[v.y,v.y-d[1]*k],z:[z0,f(v.x-d[0]*k,v.y-d[1]*k)],line:{color:C.teal,width:8}}],{showlegend:false,scene:{camera:{eye:{x:1.6,y:-1.6,z:1}}}});
 P.plot(b,[{type:'contour',x:xs,y:xs,z,colorscale:CS,showscale:false,contours:{coloring:'lines'},line:{width:1.5}}],{showlegend:false,xaxis:{scaleanchor:'y'},annotations:[P.arrow(v.x,v.y,v.x+d[0]*k*1.5,v.y+d[1]*k*1.5,C.rose,'∇f'),P.arrow(v.x,v.y,v.x-d[0]*k*1.5,v.y-d[1]*k*1.5,C.teal,'−∇f')]});
 info.innerHTML=P.kv([['f(x, y)',P.f(z0)],['∂f/∂x',P.f(d[0]),1],['∂f/∂y',P.f(d[1]),1],['steepness |∇f|',P.f(Math.hypot(...d))]]);
},{n:2,h:400})}},

{id:'chain-rule',m:'math',t:'The chain rule',
why:R`When functions are nested, the output of one feeding the next, the slope of the whole chain is the product of the slopes of each link. A neural network is a long chain of simple functions, so <b>backpropagation is just the chain rule</b> applied link by link from the output back to the inputs.`,
ex:R`<p>You climb at 300 m per hour, and the air cools by 0.006 °C per metre of height. How fast does your temperature change? Multiply the rates: \(300\times(-0.006)=-1.8\) °C per hour. Rate of (temperature per height) × rate of (height per time).</p>`,
steps:[R`Take \(y=\sin(x^2)\). Name the inner part \(u=x^2\), so \(y=\sin u\).`,R`Slope of the outer link: \(dy/du=\cos u\).`,R`Slope of the inner link: \(du/dx=2x\).`,R`Multiply: \(dy/dx=\cos(x^2)\cdot2x\).`,R`At \(x=1\): \(\cos(1)\cdot2=0.540\times2=1.081\).`,R`A deep network with layers \(f_3(f_2(f_1(x)))\) works the same: \(\frac{dy}{dx}=f_3'\cdot f_2'\cdot f_1'\). If many of these factors are small, the product vanishes; that is the vanishing gradient problem.`],
f:[R`\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}\qquad \frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)`],
code:R`import torch
x = torch.tensor(1.0, requires_grad=True)
torch.sin(x**2).backward()
print(x.grad)   # tensor(1.0806)`,
viz(box,P){P.ctl(box,[{k:'x',l:'Point x',min:-2.5,max:2.5,step:.05,v:1}],(v,[a,b],info)=>{
 const f=x=>Math.sin(x*x),df=x=>2*x*Math.cos(x*x),xs=P.ls(-2.6,2.6,300),w=P.ls(v.x-.6,v.x+.6,2);
 P.plot(a,[P.L(xs,xs.map(f),'y = sin(x²)',C.dusk),P.L(w,w.map(t=>f(v.x)+df(v.x)*(t-v.x)),'tangent',C.rose),P.S([v.x],[f(v.x)],'',C.ink,{showlegend:false})],{yaxis:{range:[-1.5,1.5]}});
 P.plot(b,[P.L(xs,xs.map(df),'dy/dx = 2x·cos(x²)',C.teal),P.S([v.x],[df(v.x)],'',C.rose,{showlegend:false})],{});
 info.innerHTML=P.kv([['inner slope du/dx = 2x',P.f(2*v.x,3)],['outer slope cos(u)',P.f(Math.cos(v.x*v.x),3)],['product = dy/dx',P.f(df(v.x),3),1]]);
},{n:2,h:320})}},

{id:'integrals',m:'math',t:'Integrals and area',
why:R`An integral adds up infinitely many thin slices: it is the area under a curve. In data science, the probability that a continuous variable lands in a range is an area under its density curve, and an expected value is an integral.`,
ex:R`<p>Your speedometer reads \(v(t)\). The distance you travelled is the area under the speed–time graph. Drive at a constant 60 km/h for 2 hours and that area is a rectangle: 120 km.</p>`,
steps:[R`Find \(\int_0^2x^2\,dx\), the area under \(x^2\) from 0 to 2.`,R`Approximate with 4 rectangles of width 0.5, height taken at each right edge: heights 0.25, 1, 2.25, 4.`,R`Sum: \((0.25+1+2.25+4)\times0.5=3.75\). Too big, because the rectangles overshoot the curve.`,R`With 100 rectangles the sum is about 2.71.`,R`Exact answer from the antiderivative \(x^3/3\): \(8/3-0=2.667\). Integration is the reverse of differentiation.`],
f:[R`\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^nf(x_i)\,\Delta x\qquad \int_a^bf(x)\,dx=F(b)-F(a)`],
code:R`from scipy.integrate import quad
area, err = quad(lambda x: x**2, 0, 2)
print(area)   # 2.6666...`,
viz(box,P){const fs={sq:[x=>x*x,'x²'],sin:[x=>Math.sin(x)+1.2,'sin x + 1.2'],bell:[x=>3*Math.exp(-x*x),'3·e^(−x²)']};
P.ctl(box,[{k:'fn',l:'Function',opt:[['sq','x²'],['sin','sin x + 1.2'],['bell','3·e^(−x²)']]},{k:'a',l:'From a',min:-2,max:1,step:.1,v:0},{k:'b',l:'To b',min:1.2,max:3,step:.1,v:2},{k:'n',l:'Rectangles n',min:1,max:60,v:4}],(v,el,info)=>{
 const f=fs[v.fn][0],dx=(v.b-v.a)/v.n,cx=P.range(v.n).map(i=>v.a+dx*(i+.5)),hs=cx.map(c=>f(c+dx/2)),xs=P.ls(-2.2,3.2,200);
 let ex=0;const N=4000;for(let i=0;i<N;i++)ex+=f(v.a+(v.b-v.a)*(i+.5)/N)*(v.b-v.a)/N;
 P.plot(el,[P.B(cx,hs,'rectangles','rgba(255,143,163,.45)',{width:dx*.98}),P.L(xs,xs.map(f),'f(x)',C.teal)],{bargap:0});
 info.innerHTML=P.kv([['rectangle sum',P.f(P.sum(hs)*dx,4),1],['exact area',P.f(ex,4)],['error',P.f(Math.abs(P.sum(hs)*dx-ex),4)]]);
})}},

{id:'gradient-descent',m:'math',t:'Gradient descent',
why:R`Gradient descent is how almost every model learns. Start with any guess, measure the slope of the error, take a small step downhill, and repeat. The <b>learning rate</b> is the step size: too small and training crawls, too large and you overshoot the valley and bounce out of it.`,
ex:R`<p>You are on a mountain in thick fog at night and want to reach the valley. You cannot see, but you can feel which way the ground tilts under your feet. Take a step that way, feel again, repeat.</p>`,
steps:[R`Minimise \(f(w)=(w-3)^2\). Its derivative is \(f'(w)=2(w-3)\).`,R`Start at \(w=0\) with learning rate \(\eta=0.1\).`,R`Step 1: slope \(=2(0-3)=-6\). Update \(w=0-0.1(-6)=0.6\).`,R`Step 2: slope \(=-4.8\), \(w=1.08\). Step 3: slope \(=-3.84\), \(w=1.464\).`,R`Each step closes 20% of the remaining gap (3 → 2.4 → 1.92 → 1.54 …), so \(w\) glides towards 3.`,R`With \(\eta=1.1\): \(w=0\to6.6\to-1.32\to\dots\) The gap is multiplied by −1.2 each step, so it bounces ever further away: divergence.`],
f:[R`w_{t+1}=w_t-\eta\,\nabla L(w_t)`],
code:R`w, lr = 0.0, 0.1
for step in range(50):
    grad = 2 * (w - 3)
    w -= lr * grad
print(w)   # ~3.0`,
note:'Loss = x² + 4y², a long narrow valley. Raise the learning rate past 0.25 and the steep y-direction starts to zig-zag and then blow up.',
viz(box,P){P.ctl(box,[{k:'lr',l:'Learning rate',min:.01,max:.3,step:.01,v:.1},{k:'x0',l:'Start x',min:-4,max:4,step:.1,v:-3.5},{k:'y0',l:'Start y',min:-2,max:2,step:.1,v:1.6},{k:'n',l:'Steps',min:1,max:60,v:25}],(v,[a,b],info)=>{
 const f=(x,y)=>x*x+4*y*y,xs=P.ls(-4,4,50),ys=P.ls(-2.2,2.2,50),z=ys.map(y=>xs.map(x=>f(x,y)));let p=[v.x0,v.y0];const path=[p];
 for(let i=0;i<v.n;i++){p=[p[0]-v.lr*2*p[0],p[1]-v.lr*8*p[1]];path.push(p)}
 const cl=path.map(q=>[Math.max(-4,Math.min(4,q[0])),Math.max(-2.2,Math.min(2.2,q[1]))]);
 P.plot(a,[{type:'surface',x:xs,y:ys,z,colorscale:CS,showscale:false,opacity:.85},{type:'scatter3d',mode:'lines+markers',x:cl.map(q=>q[0]),y:cl.map(q=>q[1]),z:cl.map(q=>f(...q)+.2),line:{color:C.teal,width:5},marker:{size:3,color:'#fff'}}],{showlegend:false,scene:{zaxis:{range:[0,36]},camera:{eye:{x:-1.4,y:-1.7,z:1.1}}}});
 P.plot(b,[{type:'contour',x:xs,y:ys,z,colorscale:CS,showscale:false,contours:{coloring:'lines'}},P.L(cl.map(q=>q[0]),cl.map(q=>q[1]),'',C.teal,{mode:'lines+markers',marker:{color:'#fff',size:5}})],{showlegend:false,xaxis:{range:[-4,4]},yaxis:{range:[-2.2,2.2]}});
 const L=f(...p);info.innerHTML=P.kv([['loss at start',P.f(f(v.x0,v.y0))],['loss after '+v.n+' steps',L>1e6?'diverged':P.f(L,4),1],['status',v.lr>=.25?'too large: unstable':v.lr<.03?'very slow':'converging']]);
},{n:2,h:380})}},

{id:'convexity',m:'math',t:'Convex and non-convex functions',
why:R`A convex function is shaped like a bowl: any valley you find is the deepest one, so gradient descent always reaches the best answer. Linear regression, logistic regression and SVMs have convex losses. Neural networks do not: their loss is an egg carton of valleys, and where you start decides where you end up.`,
ex:R`<p>Roll a marble into a salad bowl and it always ends at the bottom. Roll it onto an egg carton and it stops in whichever cup is nearest. That is why neural networks are trained several times with different random starts, or with tricks like momentum.</p>`,
steps:[R`Test for convexity: the straight line between any two points on the curve must lie on or above the curve.`,R`For \(f(x)=x^2\): \(f(-1)=1\), \(f(3)=9\). At the midpoint \(x=1\), \(f=1\), which is below the chord height \((1+9)/2=5\). ✓`,R`Shortcut: a function is convex if its second derivative is never negative. \(f''(x)=2\ge0\).`,R`Now \(g(x)=x^4-3x^2+x\): \(g''(x)=12x^2-6\), negative near 0. Not convex.`,R`\(g\) has two valleys: near \(x=-1.30\) (value −3.51, the global minimum) and near \(x=1.13\) (value −1.07, only local).`,R`Gradient descent started at \(x=2\) slides into the local valley at 1.13 and stays there. Started at \(x=-2\) it finds the global one.`],
f:[R`f(\lambda a+(1-\lambda)b)\le\lambda f(a)+(1-\lambda)f(b)\quad\text{for all }\lambda\in[0,1]`],
code:R`from scipy.optimize import minimize
g = lambda x: x[0]**4 - 3*x[0]**2 + x[0]
print(minimize(g, [2.0]).x)    # [1.13]  local
print(minimize(g, [-2.0]).x)   # [-1.30] global`,
viz(box,P){const fs={cvx:[x=>x*x/2,x=>x,'convex: x²/2'],ncv:[x=>x**4-3*x*x+x,x=>4*x**3-6*x+1,'non-convex: x⁴ − 3x² + x']};
P.ctl(box,[{k:'fn',l:'Function',opt:[['ncv','Non-convex x⁴ − 3x² + x'],['cvx','Convex x²/2']]},{k:'x0',l:'Start x',min:-2.2,max:2.2,step:.05,v:2},{k:'lr',l:'Learning rate',min:.005,max:.06,step:.005,v:.02}],(v,el,info)=>{
 const [f,df]=fs[v.fn],xs=P.ls(-2.3,2.3,200);let x=v.x0;const px=[x];for(let i=0;i<200;i++){x-=v.lr*df(x);x=Math.max(-3,Math.min(3,x));px.push(x)}
 P.plot(el,[P.L(xs,xs.map(f),'f(x)',C.dusk),P.L(px,px.map(f),'descent path',C.teal,{mode:'markers',marker:{size:6,color:C.teal}}),P.S([x],[f(x)],'end',C.rose,{marker:{size:14}})],{yaxis:{range:[-4.5,6]}});
 info.innerHTML=P.kv([['ended at x',P.f(x),1],['f(x) there',P.f(f(x))],['',v.fn==='ncv'?(x>0?'stuck in the local valley':'found the global valley'):'convex: always the same bottom']]);
})}},

{id:'taylor-series',m:'math',t:'Taylor series',
why:R`Near any point, a smooth function can be imitated by a polynomial built from its derivatives: value, slope, curvature and so on. More terms means a good fit over a wider range. Calculators compute \(\sin x\) this way, and optimisers like Newton's method treat the loss as a local quadratic (the first three Taylor terms).`,
ex:R`<p>Your phone cannot "know" \(\sin(1)\). It evaluates \(1-1^3/6+1^5/120=0.8417\), which already matches the true \(0.8415\) to three decimals.</p>`,
steps:[R`Expand \(\sin x\) around 0. Its derivatives at 0 cycle: \(\sin0=0,\ \cos0=1,\ -\sin0=0,\ -\cos0=-1\).`,R`Each derivative becomes a term \(f^{(n)}(0)\,x^n/n!\).`,R`So \(\sin x\approx x-\frac{x^3}{6}+\frac{x^5}{120}-\dots\)`,R`At \(x=1\): \(1-0.1667+0.0083=0.8417\). True value 0.8415.`,R`Far from 0 (say \(x=4\)) a few terms are not enough; add terms with the slider and the fit spreads outward.`],
f:[R`f(x)\approx\sum_{n=0}^{N}\frac{f^{(n)}(a)}{n!}(x-a)^n=f(a)+f'(a)(x-a)+\frac{f''(a)}{2}(x-a)^2+\dots`],
code:R`import sympy as sp
x = sp.symbols('x')
print(sp.series(sp.sin(x), x, 0, 6))   # x - x**3/6 + x**5/120 + O(x**6)`,
viz(box,P){const fac=n=>n<2?1:n*fac(n-1);const fs={sin:[Math.sin,n=>[0,1,0,-1][n%4]],cos:[Math.cos,n=>[1,0,-1,0][n%4]],exp:[Math.exp,()=>1]};
P.ctl(box,[{k:'fn',l:'Function',opt:[['sin','sin x'],['cos','cos x'],['exp','eˣ']]},{k:'n',l:'Number of terms (degree)',min:0,max:15,v:3}],(v,el,info)=>{
 const [f,d]=fs[v.fn],xs=P.ls(-6,6,300),ap=x=>{let s=0;for(let k=0;k<=v.n;k++)s+=d(k)*x**k/fac(k);return s};
 P.plot(el,[P.L(xs,xs.map(f),'true function',C.dusk,{line:{width:5}}),P.L(xs,xs.map(ap),'Taylor polynomial',C.rose)],{yaxis:{range:v.fn==='exp'?[-2,20]:[-2.5,2.5]}});
 info.innerHTML=P.kv([['approx at x = 1',P.f(ap(1),5),1],['true at x = 1',P.f(f(1),5)],['error at x = 3',P.f(Math.abs(ap(3)-f(3)),4)]]);
})}},

{id:'norms',m:'math',t:'Norms and distance',
why:R`A norm measures the size of a vector, and the norm of a difference is a distance. L2 is straight-line distance, L1 is city-block distance and L∞ is the biggest single component. The shape of each norm's "unit ball" explains why L1 regularisation (Lasso) sets weights to exactly zero while L2 (Ridge) only shrinks them.`,
ex:R`<p>A taxi in a grid city goes from \((0,0)\) to \((3,4)\). It must drive 7 blocks (L1 distance), although a crow flies only 5 (L2 distance). K-nearest neighbours gives different answers depending on which distance you choose.</p>`,
steps:[R`Take \(v=(3,-4)\).`,R`L1: add absolute values: \(|3|+|-4|=7\).`,R`L2: square, add, root: \(\sqrt{9+16}=5\).`,R`L∞: the largest absolute value: \(\max(3,4)=4\).`,R`General Lp: \(\left(|3|^p+|4|^p\right)^{1/p}\). As \(p\) grows it slides from 7 down towards 4.`,R`The L1 ball is a diamond with sharp corners on the axes. When a loss is minimised inside it, the solution often lands on a corner, where some weights are exactly 0. That is sparsity.`],
f:[R`\|v\|_p=\Big(\sum_i|v_i|^p\Big)^{1/p}\qquad \|v\|_1=\sum|v_i|\quad \|v\|_2=\sqrt{\sum v_i^2}\quad \|v\|_\infty=\max|v_i|`],
code:R`import numpy as np
v = np.array([3, -4])
print(np.linalg.norm(v, 1), np.linalg.norm(v), np.linalg.norm(v, np.inf))   # 7.0 5.0 4.0`,
note:'All points at distance 1 from the centre, for different p. Dotted: the L1 diamond and the L2 circle for reference.',
viz(box,P){P.ctl(box,[{k:'p',l:'p',min:.5,max:10,step:.1,v:1}],(v,el,info)=>{
 const t=P.ls(0,2*Math.PI,400),ball=p=>[t.map(a=>Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**(2/p)),t.map(a=>Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**(2/p))];
 const [x,y]=ball(v.p),[x1,y1]=ball(1),[x2,y2]=ball(2);
 P.plot(el,[P.L(x1,y1,'L1',C.dusk,{line:{dash:'dot',width:1.5}}),P.L(x2,y2,'L2',C.teal,{line:{dash:'dot',width:1.5}}),P.L(x,y,'Lp, p = '+v.p,C.rose,{fill:'toself',fillcolor:'rgba(255,143,163,.15)'})],{xaxis:{range:[-1.5,1.5],scaleanchor:'y'},yaxis:{range:[-1.3,1.3]}});
 info.innerHTML=P.kv([['‖(3, −4)‖ for this p',P.f((3**v.p+4**v.p)**(1/v.p),3),1],['L1',7],['L2',5],['L∞',4]]);
})}}
);
}
