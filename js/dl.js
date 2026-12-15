{
const sig=z=>1/(1+Math.exp(-z));
const acts={sigmoid:[sig,x=>sig(x)*(1-sig(x))],tanh:[Math.tanh,x=>1-Math.tanh(x)**2],relu:[x=>Math.max(0,x),x=>x>0?1:0],leaky:[x=>x>0?x:.1*x,x=>x>0?1:.1],gelu:[x=>.5*x*(1+Math.tanh(.7978845608*(x+.044715*x**3))),x=>{const h=1e-4,g=t=>.5*t*(1+Math.tanh(.7978845608*(t+.044715*t**3)));return(g(x+h)-g(x-h))/2/h}],softplus:[x=>Math.log1p(Math.exp(x)),sig]};
const netDiagram=(layers,vals,drop=[])=>{const ex=[],ey=[],nx=[],ny=[],txt=[],col=[];layers.forEach((n,l)=>{for(let i=0;i<n;i++){nx.push(l);ny.push((i-(n-1)/2));txt.push(vals&&vals[l]?P.f(vals[l][i]):'');col.push(drop[l]&&drop[l][i]?'rgba(207,193,216,.18)':l===0?C.teal:l===layers.length-1?C.rose:C.dusk);if(l<layers.length-1)for(let j=0;j<layers[l+1];j++){if(drop[l]&&drop[l][i]||drop[l+1]&&drop[l+1][j])continue;ex.push(l,l+1,null);ey.push(i-(n-1)/2,j-(layers[l+1]-1)/2,null)}}});return[P.L(ex,ey,'','rgba(207,193,216,.35)',{line:{width:1},hoverinfo:'skip'}),{type:'scatter',mode:'markers+text',x:nx,y:ny,text:txt,textfont:{color:'#fff',size:12},marker:{size:34,color:col,line:{color:'#1a0f1f',width:2}},hoverinfo:'skip'}]};
const hidden={showlegend:false,xaxis:{visible:false},yaxis:{visible:false},margin:{l:10,r:10,t:10,b:10}};
const img=(()=>{const z=P.range(16).map(()=>Array(16).fill(0));for(let r=3;r<13;r++)for(let c=3;c<13;c++){if(r===3||r===12||c===3||c===12)z[r][c]=1}for(let i=0;i<16;i++){if(i>1&&i<14)z[i][i]=Math.max(z[i][i],.7)}for(let r=6;r<10;r++)for(let c=6;c<10;c++)z[r][c]=.5;return z})();

T.push(
{id:'perceptron',m:'dl',t:'The perceptron',
why:R`The perceptron (1958) is the ancestor of every neural network. It computes a weighted sum of its inputs plus a bias and fires if the result is positive. Its learning rule is simple: when it gets an example wrong, nudge the weights toward the right answer. It works whenever a straight line can separate the classes, and fails on XOR, which is exactly why hidden layers were invented.`,
ex:R`<p>Deciding whether to go to a cricket match: good weather (weight 3), a friend is coming (weight 2), ticket is expensive (weight −2), threshold 2. Good weather and an expensive ticket give 3 − 2 = 1 < 2: stay home. Add the friend: 3 + 2 − 2 = 3 ≥ 2: go.</p>`,
steps:[R`Start with \(w=(0,0)\), \(b=0\). Predict \(+1\) if \(w\cdot x+b>0\), else \(-1\).`,R`Example \(x=(2,1)\), \(y=+1\): score 0 → predicts −1. Wrong, so update \(w\leftarrow w+yx=(2,1)\), \(b\leftarrow b+y=1\).`,R`Example \(x=(-1,-2)\), \(y=-1\): score \(-2-2+1=-3\) → −1. Correct, no change.`,R`Example \(x=(1,-1)\), \(y=-1\): score \(2-1+1=2\) → +1. Wrong: \(w=(2,1)-(1,-1)=(1,2)\), \(b=0\).`,R`Repeat passes over the data until a whole pass has no mistakes. On XOR that never happens.`],
f:[R`\hat y=\text{sign}(w\cdot x+b)\qquad \text{if }\hat y\neq y:\ w\leftarrow w+\eta\,y\,x,\ \ b\leftarrow b+\eta\,y`],
code:R`from sklearn.linear_model import Perceptron
p = Perceptron().fit(X, y)
print(p.coef_, p.intercept_, p.score(X, y))`,
viz(box,P){let w,b,ep,hist;const mk=kind=>{const r=P.rng(3),X=[],y=[];for(let i=0;i<80;i++){const a=r()*4-2,c=r()*4-2;X.push([a,c]);y.push(kind==='xor'?(a*c>0?1:-1):(a+.6*c>.3?1:-1))}return{X,y}};let D;
P.ctl(box,[{k:'kind',l:'Data',opt:[['lin','Separable by a line'],['xor','XOR (not separable)']]},{btn:'Train one pass',k:'step',pri:1},{btn:'Reset',k:'reset'}],(v,[a,c],info,ev)=>{
 if(ev==='init'||ev==='kind'||ev==='reset'){D=mk(v.kind);w=[.1,-.5];b=0;ep=0;hist=[]}
 if(ev==='step'){let m=0;D.X.forEach((x,i)=>{if(D.y[i]*(w[0]*x[0]+w[1]*x[1]+b)<=0){w=[w[0]+.2*D.y[i]*x[0],w[1]+.2*D.y[i]*x[1]];b+=.2*D.y[i];m++}});ep++;hist.push(m)}
 const xs=[-2.2,2.2];
 P.plot(a,[P.S(D.X.map(x=>x[0]),D.X.map(x=>x[1]),'',D.y.map(t=>t>0?C.rose:C.teal)),P.L(xs,xs.map(x=>Math.abs(w[1])<1e-9?0:-(w[0]*x+b)/w[1]),'',C.sun,{line:{width:3}})],{showlegend:false,xaxis:{range:[-2.2,2.2],scaleanchor:'y'},yaxis:{range:[-2.2,2.2]}});
 P.plot(c,[P.B(hist.map((_,i)=>i+1),hist,'',C.dusk)],{xaxis:{title:'pass'},yaxis:{title:'mistakes in pass'},showlegend:false});
 info.innerHTML=P.kv([['passes',ep],['mistakes last pass',hist.length?hist[hist.length-1]:'—',1],['w',`(${P.f(w[0])}, ${P.f(w[1])})`],['b',P.f(b)]]);
},{n:2,h:320})}},

{id:'activation-functions',m:'dl',t:'Activation functions',
why:R`Without a non-linear activation, stacking layers is pointless: many linear layers collapse into one linear layer. Activations bend the output so networks can model curves. <b>ReLU</b> is the default in hidden layers: cheap, and its slope of 1 keeps gradients alive. <b>Sigmoid</b> and <b>tanh</b> saturate (go flat) for large inputs, which starves learning. <b>GELU</b> is the smooth ReLU used in transformers. <b>Softmax</b> turns a vector of scores into probabilities at the output.`,
ex:R`<p>A dimmer switch vs an on/off switch. ReLU is "off below zero, proportional above". Sigmoid is a dimmer that is nearly fully on or off for most positions, with all the sensitivity squeezed into the middle.</p>`,
steps:[R`ReLU: \(\max(0,-2)=0\), \(\max(0,3)=3\). Slope 0 or 1.`,R`Sigmoid at 0 is 0.5 with slope 0.25, its maximum. At 5 the slope is about 0.0066: nearly flat.`,R`tanh ranges over (−1, 1) and is centred on 0, which helps the next layer; its slope at 0 is 1.`,R`Softmax of scores (2, 1, 0): \(e^2=7.39,\ e^1=2.72,\ e^0=1\), sum 11.11 → probabilities 0.665, 0.245, 0.090.`,R`ReLU's flaw: a neuron stuck below 0 gets zero gradient forever ("dead ReLU"). Leaky ReLU keeps a small slope (0.1 here; 0.01 is also common).`],
f:[R`\text{ReLU}(x)=\max(0,x)\quad \sigma(x)=\frac{1}{1+e^{-x}}\quad \tanh(x)=\frac{e^x-e^{-x}}{e^x+e^{-x}}\quad \text{softmax}(z)_i=\frac{e^{z_i}}{\sum_je^{z_j}}`],
code:R`import torch, torch.nn.functional as F
x = torch.linspace(-5, 5, 11)
print(F.relu(x), torch.sigmoid(x), F.gelu(x))
print(F.softmax(torch.tensor([2., 1., 0.]), dim=0))   # [0.665, 0.245, 0.090]`,
viz(box,P){P.ctl(box,[{k:'f',l:'Activation',opt:[['relu','ReLU'],['sigmoid','Sigmoid'],['tanh','tanh'],['leaky','Leaky ReLU'],['gelu','GELU'],['softplus','Softplus']]},{k:'x',l:'Input x',min:-5,max:5,step:.1,v:1}],(v,el,info)=>{
 const [f,d]=acts[v.f],xs=P.ls(-5,5,300);
 P.plot(el,[P.L(xs,xs.map(f),'f(x)',C.rose),P.L(xs,xs.map(d),"slope f′(x)",C.teal,{line:{dash:'dash'}}),P.S([v.x],[f(v.x)],'',C.ink,{showlegend:false,marker:{size:11}})],{yaxis:{range:[-1.5,3]}});
 info.innerHTML=P.kv([['f(x)',P.f(f(v.x),4),1],['slope',P.f(d(v.x),4),1],['',d(v.x)<.05?'flat here: gradient nearly vanishes':'gradient flows']]);
})}},

{id:'neural-network-forward',m:'dl',t:'Neural networks: the forward pass',
why:R`A neural network is layers of simple units. Each unit takes a weighted sum of the previous layer's outputs, adds a bias and applies an activation. Information flows forward from inputs to output. With enough hidden units, such a network can approximate almost any smooth function: the <b>universal approximation theorem</b>.`,
ex:R`<p>Two inputs (size and age of a flat), three hidden units that each learn some combination ("big and new", "small and old"…), one output: the predicted price. Change an input and watch every value downstream update.</p>`,
steps:[R`Inputs \(x=(1,2)\).`,R`Hidden unit 1: weights (0.5, −0.3), bias 0.1: \(z=0.5-0.6+0.1=0\) → ReLU → 0.`,R`Hidden unit 2: weights (0.8, 0.2), bias −0.5: \(z=0.8+0.4-0.5=0.7\) → ReLU → 0.7.`,R`Output: weights (1.0, 1.5), bias 0.2: \(0+1.05+0.2=1.25\).`,R`In matrix form a whole layer is one multiplication: \(h=\text{ReLU}(W_1x+b_1)\), \(\hat y=W_2h+b_2\). GPUs are fast at exactly this.`],
f:[R`h^{(l)}=g\big(W^{(l)}h^{(l-1)}+b^{(l)}\big)\qquad h^{(0)}=x`],
code:R`import torch.nn as nn
net = nn.Sequential(nn.Linear(2, 3), nn.ReLU(), nn.Linear(3, 1))
print(net(torch.tensor([[1.0, 2.0]])))`,
note:'Left: the network with live values in each unit. Right: the output for every pair of inputs, as a 3D surface. Each ReLU unit adds a fold; together they build a piecewise-flat landscape.',
viz(box,P){const W1=[[1.2,-.8],[-.6,1.1],[.9,.9]],b1=[.2,.1,-.6],W2=[1.3,-1.1,.8],b2=.1,net=(x,y)=>{const h=W1.map((w,i)=>Math.max(0,w[0]*x+w[1]*y+b1[i]));return[h,P.sum(h.map((t,i)=>t*W2[i]))+b2]};
P.ctl(box,[{k:'x1',l:'Input x₁',min:-2,max:2,step:.1,v:1},{k:'x2',l:'Input x₂',min:-2,max:2,step:.1,v:.5}],(v,[a,b],info)=>{
 const [h,o]=net(v.x1,v.x2),g=P.ls(-2,2,40);
 P.plot(a,netDiagram([2,3,1],[[v.x1,v.x2],h,[o]]),{...hidden,xaxis:{visible:false,range:[-.4,2.4]},yaxis:{visible:false,range:[-1.8,1.8]}});
 P.plot(b,[{type:'surface',x:g,y:g,z:g.map(y=>g.map(x=>net(x,y)[1])),colorscale:CS,showscale:false,opacity:.9},{type:'scatter3d',mode:'markers',x:[v.x1],y:[v.x2],z:[o],marker:{size:6,color:'#fff'}}],{showlegend:false,scene:{xaxis:{title:'x₁'},yaxis:{title:'x₂'},zaxis:{title:'output'},camera:{eye:{x:1.5,y:-1.5,z:1}}}});
 info.innerHTML=P.kv([['hidden values',h.map(t=>P.f(t)).join(', ')],['output',P.f(o,3),1],['active units',h.filter(t=>t>0).length+' of 3']]);
},{n:2,h:360})}},

{id:'backpropagation',m:'dl',t:'Backpropagation and training',
why:R`Training needs the gradient of the loss with respect to every weight. Backpropagation gets all of them in one backward sweep: start at the loss, apply the chain rule layer by layer toward the input, and reuse each intermediate result. Then gradient descent nudges every weight. Forward, backward, update: repeat thousands of times.`,
ex:R`<p>A relay team loses a race by 2 seconds. The coach works backwards from the finish line: how much did the last runner cost, how much of that traces to the handover, how much to the runner before. Each person gets their share of the blame and adjusts.</p>`,
steps:[R`Tiny net: \(x=1\), \(h=\text{ReLU}(w_1x)\), \(\hat y=w_2h\), loss \(L=\frac12(\hat y-y)^2\). Start \(w_1=0.6\), \(w_2=0.8\), target \(y=1\).`,R`Forward: \(h=0.6\), \(\hat y=0.48\), \(L=\frac12(0.52)^2=0.135\).`,R`Backward: \(\partial L/\partial\hat y=\hat y-y=-0.52\).`,R`\(\partial L/\partial w_2=-0.52\times h=-0.312\). \(\partial L/\partial h=-0.52\times w_2=-0.416\).`,R`ReLU passes the gradient (since \(h>0\)): \(\partial L/\partial w_1=-0.416\times x=-0.416\).`,R`Update with learning rate 0.5: \(w_2=0.956\), \(w_1=0.808\). New prediction 0.772, loss 0.026. Five times smaller after one step.`],
f:[R`\frac{\partial L}{\partial W^{(l)}}=\delta^{(l)}\,h^{(l-1)T}\qquad \delta^{(l)}=\big(W^{(l+1)T}\delta^{(l+1)}\big)\odot g'\big(z^{(l)}\big)`],
code:R`for x, y in loader:
    loss = loss_fn(model(x), y)   # forward
    optimizer.zero_grad()
    loss.backward()               # backpropagation
    optimizer.step()              # gradient descent update`,
note:'A real 2-layer network training live in your browser with hand-written backpropagation. Left: what it predicts everywhere. Right: the loss falling.',
viz(box,P){let st;const mk=k=>{const r=P.rng(5),X=[],y=[];for(let i=0;i<200;i++){const a=r()*4-2,b=r()*4-2;X.push([a,b]);y.push(k==='xor'?+(a*b>0):k==='circle'?+(a*a+b*b<1.6):+(Math.sin(2*a)>b*.8))}return{X,y}};
const init=(H,seed)=>{const r=P.rng(seed);return{W1:P.range(H).map(()=>[P.randn(r),P.randn(r)]),b1:Array(H).fill(0),W2:P.range(H).map(()=>P.randn(r)*.5),b2:0,loss:[]}};
const fwd=(n,x)=>{const h=n.W1.map((w,i)=>Math.tanh(w[0]*x[0]+w[1]*x[1]+n.b1[i]));return[h,sig(P.sum(h.map((t,i)=>t*n.W2[i]))+n.b2)]};
const train=(n,D,lr,steps)=>{const N=D.y.length,H=n.W2.length;for(let s=0;s<steps;s++){const gW1=n.W1.map(()=>[0,0]),gb1=Array(H).fill(0),gW2=Array(H).fill(0);let gb2=0,L=0;D.X.forEach((x,k)=>{const [h,p]=fwd(n,x),d=p-D.y[k];L-=D.y[k]?Math.log(p+1e-9):Math.log(1-p+1e-9);gb2+=d;h.forEach((t,i)=>{gW2[i]+=d*t;const dz=d*n.W2[i]*(1-t*t);gW1[i][0]+=dz*x[0];gW1[i][1]+=dz*x[1];gb1[i]+=dz})});for(let i=0;i<H;i++){n.W1[i][0]-=lr*gW1[i][0]/N;n.W1[i][1]-=lr*gW1[i][1]/N;n.b1[i]-=lr*gb1[i]/N;n.W2[i]-=lr*gW2[i]/N}n.b2-=lr*gb2/N;n.loss.push(L/N)}};
let D;P.ctl(box,[{k:'data',l:'Problem',opt:[['xor','XOR'],['circle','Circle'],['wave','Wave']]},{k:'H',l:'Hidden units',min:1,max:16,v:6},{k:'lr',l:'Learning rate',min:.05,max:3,step:.05,v:1},{btn:'Train',k:'go',pri:1},{btn:'Reset',k:'reset'}],(v,[a,b],info,ev)=>{
 if(ev==='init'||ev==='data'||ev==='H'||ev==='reset'){P.stop();D=mk(v.data);st=init(v.H,v.H*13)}
 const g=P.ls(-2,2,36),draw=()=>{P.plot(a,[{type:'heatmap',x:g,y:g,z:g.map(y=>g.map(x=>fwd(st,[x,y])[1])),colorscale:CS2,zmin:0,zmax:1,showscale:false,opacity:.75,hoverinfo:'skip'},P.S(D.X.map(x=>x[0]),D.X.map(x=>x[1]),'',D.y.map(t=>t?C.rose:C.teal),{marker:{size:6,line:{color:'#1a0f1f',width:1}}})],{showlegend:false,xaxis:{range:[-2,2]},yaxis:{range:[-2,2]}});
  P.plot(b,[P.L(st.loss.map((_,i)=>i),st.loss,'',C.sun)],{showlegend:false,xaxis:{title:'training step'},yaxis:{title:'log loss',rangemode:'tozero'}});
  info.innerHTML=P.kv([['steps',st.loss.length],['loss',st.loss.length?P.f(st.loss[st.loss.length-1],4):'—',1],['accuracy',P.f(100*P.mean(D.X.map((x,i)=>+((fwd(st,x)[1]>.5)===!!D.y[i]))),1)+'%']])};
 if(ev==='go'){P.stop();let k=0;P.every(()=>{train(st,D,v.lr,20);draw();if(++k>=40)P.stop()},40)}else draw();
},{n:2,h:340})}},

{id:'loss-functions',m:'dl',t:'Loss functions',
why:R`The loss turns "how wrong is the model?" into one number to minimise, and its shape decides what the model cares about. <b>MSE</b> punishes big errors heavily. <b>MAE</b> treats all errors evenly and shrugs off outliers. <b>Huber</b> is MSE for small errors and MAE for big ones. For classification, <b>binary cross-entropy</b> explodes as a confident prediction turns out wrong; <b>hinge</b> (SVMs) stops caring once an example is safely beyond the margin.`,
ex:R`<p>House-price data with a few mansions: MSE lets the mansions dominate the fit; Huber keeps them from hijacking it. A fraud model that says "0.1% chance of fraud" on a real fraud pays a huge cross-entropy penalty, which is what you want.</p>`,
steps:[R`Error of 3: MSE term = 9, MAE term = 3.`,R`Huber with δ = 1: since |3| > 1, loss = δ(|e| − δ/2) = 2.5. Linear growth, like MAE.`,R`Error of 0.5: Huber = ½ × 0.5² = 0.125, quadratic like MSE.`,R`True label 1, predicted 0.9: cross-entropy = −ln 0.9 = 0.105.`,R`True label 1, predicted 0.1: −ln 0.1 = 2.30. Predicted 0.01: 4.61. Confident mistakes cost the most.`],
f:[R`\text{Huber}_\delta(e)=\begin{cases}\tfrac12e^2&|e|\le\delta\\ \delta(|e|-\tfrac12\delta)&\text{else}\end{cases}\qquad \text{BCE}=-[y\ln p+(1-y)\ln(1-p)]`],
code:R`import torch.nn as nn
nn.MSELoss(); nn.L1Loss(); nn.HuberLoss(delta=1.0)
nn.BCEWithLogitsLoss(); nn.CrossEntropyLoss()`,
viz(box,P){P.ctl(box,[{k:'d',l:'Huber δ',min:.2,max:3,step:.1,v:1},{k:'p',l:'Predicted P(class 1), true class = 1',min:.01,max:.99,step:.01,v:.9}],(v,[a,b],info)=>{
 const e=P.ls(-4,4,200),hub=x=>Math.abs(x)<=v.d?.5*x*x:v.d*(Math.abs(x)-v.d/2),ps=P.ls(.005,.995,200),m=P.ls(-2,3,200);
 P.plot(a,[P.L(e,e.map(x=>x*x),'MSE',C.rose),P.L(e,e.map(Math.abs),'MAE',C.teal),P.L(e,e.map(hub),'Huber',C.sun)],{xaxis:{title:'error (y − ŷ)'},yaxis:{range:[0,8]},title:{text:'regression',font:{size:13}}});
 P.plot(b,[P.L(ps,ps.map(p=>-Math.log(p)),'cross-entropy',C.rose),P.L(ps,ps.map(p=>Math.max(0,1-(2*p-1)*2)),'hinge (score = 4p − 2)',C.teal),P.S([v.p],[-Math.log(v.p)],'',C.ink,{showlegend:false,marker:{size:11}})],{xaxis:{title:'predicted P(class 1)'},yaxis:{range:[0,5]},title:{text:'classification, true class 1',font:{size:13}}});
 info.innerHTML=P.kv([['cross-entropy at your p',P.f(-Math.log(v.p),3),1],['Huber at error 3',P.f(hub(3),3)]]);
},{n:2,h:320})}},

{id:'optimizers',m:'dl',t:'Optimisers: SGD, momentum, RMSProp, Adam',
why:R`Plain gradient descent zig-zags across narrow valleys and crawls along flat floors. <b>Momentum</b> keeps a running velocity so steps build up in consistent directions and cancel in the zig-zag. <b>RMSProp</b> divides each step by a running size of recent gradients, giving every weight its own step size. <b>Adam</b> combines both and is the usual default for deep learning.`,
ex:R`<p>A ball rolling down a long, narrow ravine. Without momentum it bounces wall to wall. With momentum it gathers speed along the ravine floor. RMSProp is like giving each direction its own shock absorber.</p>`,
steps:[R`SGD: \(w\leftarrow w-\eta g\).`,R`Momentum: \(v\leftarrow\beta v+g\), \(w\leftarrow w-\eta v\), with \(\beta\approx0.9\): in a steady direction steps grow towards \(10\times\).`,R`RMSProp: \(s\leftarrow\rho s+(1-\rho)g^2\), \(w\leftarrow w-\eta g/\sqrt{s+\epsilon}\).`,R`Adam keeps both: \(m\) (momentum of g) and \(v\) (running \(g^2\)), with bias correction for the first steps.`,R`Adam's first step with \(g=2\): \(m=0.2,\ v=0.004\); corrected \(\hat m=2,\ \hat v=4\); step \(=\eta\cdot2/\sqrt4=\eta\). Its steps are roughly \(\eta\) in size, whatever the gradient's scale.`],
f:[R`m_t=\beta_1m_{t-1}+(1-\beta_1)g_t\quad v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2\quad w\leftarrow w-\eta\frac{\hat m_t}{\sqrt{\hat v_t}+\epsilon}`],
code:R`import torch
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
# or torch.optim.SGD(model.parameters(), lr=0.01, momentum=0.9)`,
note:'All four start at the same point on a long, curved valley (the minimum is the white star). Each shows 150 steps at the learning rates you set.',
viz(box,P){const f=(x,y)=>(1-x)**2+8*(y-x*x)**2,g=(x,y)=>[-2*(1-x)-32*x*(y-x*x),16*(y-x*x)];
P.ctl(box,[{k:'lr',l:'Learning rate (SGD, momentum)',min:.001,max:.02,step:.001,v:.006},{k:'la',l:'Learning rate (RMSProp, Adam)',min:.005,max:.2,step:.005,v:.05},{k:'n',l:'Steps',min:10,max:400,step:10,v:150}],(v,el,info)=>{
 const runs={},st=[-1.6,2.2];
 {let p=[...st];const a=[p];for(let i=0;i<v.n;i++){const d=g(...p);p=[p[0]-v.lr*d[0],p[1]-v.lr*d[1]];a.push(p)}runs.SGD=a}
 {let p=[...st],m=[0,0];const a=[p];for(let i=0;i<v.n;i++){const d=g(...p);m=[.9*m[0]+d[0],.9*m[1]+d[1]];p=[p[0]-v.lr*m[0],p[1]-v.lr*m[1]];a.push(p)}runs.Momentum=a}
 {let p=[...st],s=[0,0];const a=[p];for(let i=0;i<v.n;i++){const d=g(...p);s=s.map((q,j)=>.9*q+.1*d[j]**2);p=p.map((q,j)=>q-v.la*d[j]/Math.sqrt(s[j]+1e-8));a.push(p)}runs.RMSProp=a}
 {let p=[...st],m=[0,0],s=[0,0];const a=[p];for(let i=1;i<=v.n;i++){const d=g(...p);m=m.map((q,j)=>.9*q+.1*d[j]);s=s.map((q,j)=>.999*q+.001*d[j]**2);p=p.map((q,j)=>q-v.la*(m[j]/(1-.9**i))/(Math.sqrt(s[j]/(1-.999**i))+1e-8));a.push(p)}runs.Adam=a}
 const xs=P.ls(-2,2,80),ys=P.ls(-1,3,80),cl=a=>a.map(p=>[Math.max(-2,Math.min(2,p[0])),Math.max(-1,Math.min(3,p[1]))]);
 P.plot(el,[{type:'contour',x:xs,y:ys,z:ys.map(y=>xs.map(x=>Math.log(1+f(x,y)))),colorscale:CS,showscale:false,contours:{coloring:'lines'},ncontours:25,hoverinfo:'skip'},...Object.entries(runs).map(([k,a],i)=>{const c=cl(a);return P.L(c.map(p=>p[0]),c.map(p=>p[1]),k,PAL[i],{mode:'lines',line:{width:2.5}})}),P.S([1],[1],'minimum',C.ink,{marker:{symbol:'star',size:16},showlegend:false})],{xaxis:{range:[-2,2]},yaxis:{range:[-1,3]}});
 info.innerHTML=P.kv(Object.entries(runs).map(([k,a],i)=>{const L=f(...a[a.length-1]);return[k+' final loss',Number.isFinite(L)&&L<1e6?P.f(L,4):'diverged',i===3]}));
},{h:420})}},

{id:'vanishing-gradients',m:'dl',t:'Vanishing gradients and initialisation',
why:R`Backpropagation multiplies one factor per layer. If those factors are typically below 1, the gradient shrinks exponentially as it travels back and early layers stop learning (<b>vanishing</b>). Above 1, it grows until training blows up (<b>exploding</b>). The cures: ReLU-family activations, careful initial weight scales (Xavier for tanh, He for ReLU), normalisation layers, residual connections, and gradient clipping.`,
ex:R`<p>The whisper game: a message passed through 30 people fades to nothing if each person whispers a little quieter than they heard, or becomes a shout if each speaks a little louder. Good initialisation makes everyone repeat at the same volume.</p>`,
steps:[R`A sigmoid's slope is at most 0.25.`,R`Through 10 sigmoid layers the gradient is multiplied by at most \(0.25^{10}\approx10^{-6}\).`,R`Weights matter too: each layer multiplies by roughly (weight scale × √width).`,R`Xavier/Glorot init draws weights with variance \(1/n_{in}\) (or \(2/(n_{in}+n_{out})\)); He init uses \(2/n_{in}\) to make up for ReLU zeroing half its inputs.`,R`Residual connections (\(h_{l+1}=h_l+F(h_l)\)) add a direct path for the gradient, which is why 100+ layer networks train.`],
f:[R`\frac{\partial L}{\partial h_1}=\frac{\partial L}{\partial h_L}\prod_{l=2}^{L}W_l^T\,\text{diag}\big(g'(z_l)\big)\qquad W\sim\mathcal N\!\Big(0,\ \tfrac{2}{n_{in}}\Big)\ \text{(He)}`],
code:R`import torch.nn as nn
layer = nn.Linear(256, 256)
nn.init.kaiming_normal_(layer.weight, nonlinearity="relu")   # He init
torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)`,
note:'A real deep network with random weights, width 32. Bars: how big the gradient is when it reaches each layer (log scale). Flat bars are healthy; a slope down to the left means vanishing, up means exploding.',
viz(box,P){P.ctl(box,[{k:'a',l:'Activation',opt:[['tanh','tanh'],['sigmoid','Sigmoid'],['relu','ReLU']]},{k:'L',l:'Depth (layers)',min:2,max:40,v:20},{k:'s',l:'Weight scale × √(1 / fan-in)',min:.2,max:3,step:.05,v:1},{k:'res',l:'Residual connections',opt:[['0','Off'],['1','On']]}],(v,el,info)=>{
 const W=32,B=16,r=P.rng(4),[f,df]=acts[v.a],Ws=P.range(v.L).map(()=>P.range(W).map(()=>P.range(W).map(()=>P.randn(r)*v.s/Math.sqrt(W)))),res=v.res==='1';
 let h=P.range(B).map(()=>P.range(W).map(()=>P.randn(r)));const Z=[],Hs=[h];
 for(let l=0;l<v.L;l++){const z=h.map(x=>Ws[l].map(w=>P.sum(w.map((t,j)=>t*x[j]))));Z.push(z);h=z.map((row,b)=>row.map((t,i)=>f(t)+(res?h[b][i]:0)));Hs.push(h)}
 let gr=h.map(row=>row.map(()=>1));const norms=[];
 for(let l=v.L-1;l>=0;l--){const dz=gr.map((row,b)=>row.map((t,i)=>t*df(Z[l][b][i]))),prev=dz.map(row=>P.range(W).map(j=>P.sum(row.map((t,i)=>t*Ws[l][i][j]))));gr=res?prev.map((row,b)=>row.map((t,j)=>t+gr[b][j])):prev;norms.unshift(Math.sqrt(P.mean(gr.flat().map(t=>t*t))))}
 const lg=norms.map(n=>Math.log10(n+1e-30));
 P.plot(el,[P.B(norms.map((_,i)=>i+1),lg,'',lg.map(t=>Math.abs(t-lg[lg.length-1])>2?C.rose:C.teal))],{showlegend:false,xaxis:{title:'layer (1 = closest to input)'},yaxis:{title:'log₁₀ gradient size'}});
 info.innerHTML=P.kv([['gradient at layer 1',norms[0].toExponential(1),1],['at last layer',norms[norms.length-1].toExponential(1)],['ratio first / last',(norms[0]/norms[norms.length-1]).toExponential(1)]]);
})}},

{id:'dropout-batchnorm',m:'dl',t:'Dropout and batch normalisation',
why:R`<b>Dropout</b> switches off a random fraction p of units on every training step. No unit can rely on a particular partner, so the network learns redundant, robust features: a strong defence against overfitting. At test time all units are used. <b>Batch normalisation</b> rescales each layer's inputs to mean 0 and SD 1 over the mini-batch, then applies a learned scale and shift. It keeps activations in a healthy range and makes training faster and steadier. Transformers use the per-example cousin, layer norm.`,
ex:R`<p>A football team that trains with random players benched each session learns to play well whoever is on the pitch. That is dropout.</p>`,
steps:[R`Dropout, p = 0.5, activations (1, 2, 3, 4), random mask (1, 0, 1, 0).`,R`"Inverted dropout" scales survivors by 1/(1 − p) = 2: output (2, 0, 6, 0). The expected value stays the same, so nothing changes at test time.`,R`Batch norm on a batch of one unit's values: 2, 4, 6, 8. Mean = 5, variance = 5.`,R`Normalise: (x − 5)/√5 → −1.34, −0.45, 0.45, 1.34.`,R`Scale and shift with learned γ = 2, β = 1 → −1.68, 0.11, 1.89, 3.68. At test time running averages of mean and variance are used.`],
f:[R`\hat x=\frac{x-\mu_B}{\sqrt{\sigma_B^2+\epsilon}}\qquad y=\gamma\hat x+\beta\qquad \text{dropout: }h'=\frac{m\odot h}{1-p},\ m_i\sim\text{Bernoulli}(1-p)`],
code:R`import torch.nn as nn
block = nn.Sequential(nn.Linear(128, 64), nn.BatchNorm1d(64), nn.ReLU(), nn.Dropout(0.5))
model.train()   # dropout on, batch statistics
model.eval()    # dropout off, running statistics`,
viz(box,P){let seed=1;P.ctl(box,[{k:'p',l:'Dropout rate p',min:0,max:.8,step:.05,v:.5},{btn:'New random mask',k:'re'},{k:'sh',l:'Incoming activations: drift',min:-5,max:5,step:.5,v:3},{k:'sc',l:'Incoming activations: spread',min:.2,max:5,step:.1,v:2.5}],(v,[a,b],info,ev)=>{
 if(ev==='re')seed++;const r=P.rng(seed),L=[3,6,6,2],drop=L.map((n,l)=>P.range(n).map(()=>l>0&&l<3&&r()<v.p));
 P.plot(a,netDiagram(L,null,drop),{...hidden,xaxis:{visible:false,range:[-.4,3.4]},yaxis:{visible:false,range:[-3.3,3.3]}});
 const g=P.rng(3),x=P.range(400).map(()=>v.sh+v.sc*P.randn(g)),m=P.mean(x),s=P.sd(x),y=x.map(t=>(t-m)/s);
 P.plot(b,[{type:'histogram',x,name:'before batch norm',marker:{color:'rgba(143,122,168,.7)'},xbins:{start:-15,end:15,size:.4}},{type:'histogram',x:y,name:'after',marker:{color:'rgba(255,143,163,.7)'},xbins:{start:-15,end:15,size:.4}}],{barmode:'overlay',xaxis:{range:[-12,12]}});
 info.innerHTML=P.kv([['units dropped',P.sum(drop.flat().map(Number))+' of 12'],['before: mean / SD',P.f(m)+' / '+P.f(s)],['after: mean / SD',P.f(P.mean(y))+' / '+P.f(P.sd(y)),1]]);
},{n:2,h:320})}},

{id:'convolution',m:'dl',t:'Convolutional neural networks: convolution',
why:R`A convolution slides a small grid of weights (a <b>filter</b> or kernel) across an image. At each position it multiplies the overlapping pixels by the weights and adds them up, producing a <b>feature map</b> that lights up wherever the pattern appears. The same small filter is reused everywhere, so a CNN needs few weights and finds a pattern wherever it is. Early layers learn edges, later ones textures, parts and whole objects.`,
ex:R`<p>Your phone's face detection, medical scans flagging tumours, and self-driving cars reading road signs all start with layers of filters like the ones in this chart.</p>`,
steps:[R`Patch of pixels \(\begin{bmatrix}1&2&0\\0&1&3\\2&1&0\end{bmatrix}\), vertical-edge filter \(\begin{bmatrix}1&0&-1\\1&0&-1\\1&0&-1\end{bmatrix}\).`,R`Row 1: \(1\cdot1+2\cdot0+0\cdot(-1)=1\).`,R`Row 2: \(0+0-3=-3\). Row 3: \(2+0+0=2\).`,R`Sum: \(1-3+2=0\): no strong vertical edge in this patch.`,R`Slide by the stride and repeat. Output size \(=\frac{n-k+2p}{s}+1\): a 28 × 28 image, 3 × 3 filter, no padding, stride 1 → 26 × 26.`,R`A layer has many filters; each produces one channel of the output. The network learns the filter weights by backpropagation.`],
f:[R`(I*K)(i,j)=\sum_{m}\sum_{n}I(i+m,\,j+n)\,K(m,n)\qquad \text{out}=\Big\lfloor\frac{n-k+2p}{s}\Big\rfloor+1`],
code:R`import torch.nn as nn
conv = nn.Conv2d(in_channels=1, out_channels=8, kernel_size=3, padding=1)
print(conv(torch.randn(1, 1, 28, 28)).shape)   # [1, 8, 28, 28]`,
note:'Left: a 16 × 16 image; the yellow box is the filter’s current position. Right: the feature map; the white dot is the value computed at that position.',
viz(box,P){const K={vert:[[1,0,-1],[1,0,-1],[1,0,-1]],horiz:[[1,1,1],[0,0,0],[-1,-1,-1]],blur:[[1,1,1],[1,1,1],[1,1,1]].map(r=>r.map(x=>x/9)),sharp:[[0,-1,0],[-1,5,-1],[0,-1,0]],diag:[[2,-1,-1],[-1,2,-1],[-1,-1,2]]};
P.ctl(box,[{k:'k',l:'Filter',opt:[['vert','Vertical edges'],['horiz','Horizontal edges'],['diag','Diagonal lines'],['blur','Blur'],['sharp','Sharpen']]},{k:'r',l:'Row',min:0,max:13,v:2},{k:'c',l:'Column',min:0,max:13,v:2}],(v,[a,b],info)=>{
 const k=K[v.k],out=P.range(14).map(i=>P.range(14).map(j=>{let s=0;for(let m=0;m<3;m++)for(let n=0;n<3;n++)s+=img[i+m][j+n]*k[m][n];return s})),val=out[v.r][v.c];
 P.plot(a,[{type:'heatmap',z:img,colorscale:CS,showscale:false,xgap:1,ygap:1,hoverinfo:'z'}],{yaxis:{autorange:'reversed',scaleanchor:'x',visible:false},xaxis:{visible:false},margin:{l:4,r:4,t:4,b:4},shapes:[{type:'rect',x0:v.c-.5,x1:v.c+2.5,y0:v.r-.5,y1:v.r+2.5,line:{color:C.sun,width:3}}]});
 P.plot(b,[{type:'heatmap',z:out,colorscale:CS2,zmid:0,showscale:false,xgap:1,ygap:1},P.S([v.c],[v.r],'',C.ink,{marker:{size:10}})],{showlegend:false,yaxis:{autorange:'reversed',scaleanchor:'x',visible:false},xaxis:{visible:false},margin:{l:4,r:4,t:4,b:4}});
 info.innerHTML=P.kv([['filter',k.map(r=>'['+r.map(x=>+x.toFixed(2)).join(' ')+']').join(' ')],['value here',P.f(val,2),1],['output size','14 × 14']]);
},{n:2,h:330})}},

{id:'cnn-architecture',m:'dl',t:'Pooling, stride and CNN architecture',
why:R`A CNN stacks convolution → activation → <b>pooling</b> blocks, then ends with dense layers. Pooling shrinks each feature map by keeping one number per small window: the maximum (max pooling) or the average. That cuts computation, and makes the network tolerant to small shifts of the object. As you go deeper, maps get smaller while the number of channels grows.`,
ex:R`<p>Recognising a handwritten 7 should not depend on whether it sits one pixel left or right. After max pooling, a feature found anywhere in a 2 × 2 window gives the same output.</p>`,
steps:[R`2 × 2 window with values (1, 3, 2, 8). Max pooling → 8. Average pooling → 3.5.`,R`Pooling with window 2 and stride 2 halves width and height: 26 × 26 → 13 × 13.`,R`Parameters of a conv layer = (k × k × in_channels + 1) × out_channels. First layer: (3 × 3 × 1 + 1) × 8 = 80.`,R`Second conv (8 → 16 channels): (3 × 3 × 8 + 1) × 16 = 1,168.`,R`After the second pooling: 5 × 5 × 16 = 400 values, flattened into a dense layer to 10 classes: 400 × 10 + 10 = 4,010 parameters.`],
f:[R`\text{params}_{\text{conv}}=(k^2\,C_{in}+1)\,C_{out}\qquad \text{maxpool}(W)=\max_{(i,j)\in W}x_{ij}`],
code:R`import torch.nn as nn
cnn = nn.Sequential(
    nn.Conv2d(1, 8, 3), nn.ReLU(), nn.MaxPool2d(2),    # 28 -> 26 -> 13
    nn.Conv2d(8, 16, 3), nn.ReLU(), nn.MaxPool2d(2),   # 13 -> 11 -> 5
    nn.Flatten(), nn.Linear(400, 10))`,
note:'Left: pooling applied to the 16 × 16 image from the previous topic. Right: how the size of the data (values per image) shrinks through the network above.',
viz(box,P){P.ctl(box,[{k:'m',l:'Pooling',opt:[['max','Max'],['avg','Average']]},{k:'w',l:'Window size',min:2,max:4,v:2}],(v,[a,b],info)=>{
 const n=Math.floor(16/v.w),out=P.range(n).map(i=>P.range(n).map(j=>{const s=[];for(let m=0;m<v.w;m++)for(let q=0;q<v.w;q++)s.push(img[i*v.w+m][j*v.w+q]);return v.m==='max'?Math.max(...s):P.mean(s)}));
 P.plot(a,[{type:'heatmap',z:out,colorscale:CS,showscale:false,xgap:2,ygap:2,zmin:0,zmax:1}],{yaxis:{autorange:'reversed',scaleanchor:'x',visible:false},xaxis:{visible:false},margin:{l:4,r:4,t:4,b:4}});
 const L=[['input 28×28×1',784],['conv 26×26×8',5408],['pool 13×13×8',1352],['conv 11×11×16',1936],['pool 5×5×16',400],['dense 10',10]];
 P.plot(b,[P.B(L.map(l=>l[1]),L.map(l=>l[0]),'',L.map((_,i)=>i%2?C.dusk:C.rose),{orientation:'h',text:L.map(l=>l[1].toLocaleString()),textposition:'outside'})],{showlegend:false,yaxis:{autorange:'reversed'},xaxis:{title:'values per image',range:[0,6800]},margin:{l:120,r:10,t:10,b:40}});
 info.innerHTML=P.kv([['pooled map size',n+' × '+n,1],['shrink factor',v.w*v.w+'×'],['total parameters','80 + 1,168 + 4,010 = 5,258']]);
},{n:2,h:330})}},

{id:'rnn',m:'dl',t:'Recurrent neural networks',
why:R`An RNN reads a sequence one step at a time and carries a <b>hidden state</b>, a running memory that mixes each new input with what it remembered from before. The same weights are used at every step. It suits text, speech and sensor streams, but because memory passes through the same multiplication each step, it fades quickly: plain RNNs struggle with long-range dependencies.`,
ex:R`<p>Reading "The keys to the cabinet <b>are</b> on the table": to choose "are" over "is" you must remember "keys" across several words. An RNN carries that in its hidden state, if the gap is not too long.</p>`,
steps:[R`Update rule: \(h_t=\tanh(w_hh_{t-1}+w_xx_t)\). Take \(w_h=0.5\), \(w_x=1\), \(h_0=0\).`,R`Input sequence: 1, 0, 0, …`,R`\(h_1=\tanh(1)=0.762\).`,R`\(h_2=\tanh(0.5\times0.762)=\tanh(0.381)=0.364\).`,R`\(h_3=\tanh(0.182)=0.180\). The memory of the first input halves every step.`,R`Training uses backpropagation through time, which multiplies by \(w_h\) (times tanh slopes) once per step: the gradient fades just like the memory.`],
f:[R`h_t=\tanh(W_hh_{t-1}+W_xx_t+b)\qquad \hat y_t=W_yh_t`],
code:R`import torch.nn as nn
rnn = nn.RNN(input_size=10, hidden_size=32, batch_first=True)
out, h_n = rnn(torch.randn(4, 25, 10))   # batch 4, 25 steps`,
viz(box,P){P.ctl(box,[{k:'wh',l:'Memory weight w_h',min:-1.5,max:1.5,step:.05,v:.5},{k:'wx',l:'Input weight w_x',min:0,max:2,step:.1,v:1},{k:'seq',l:'Input sequence',opt:[['spike','One spike at step 1'],['two','Spikes at steps 1 and 15'],['noise','Random signal']]}],(v,el,info)=>{
 const N=40,r=P.rng(2),x=P.range(N).map(t=>v.seq==='spike'?+(t===1):v.seq==='two'?+(t===1||t===15):P.randn(r)*.6);let h=0;const H=x.map(t=>h=Math.tanh(v.wh*h+v.wx*t)),t=P.range(N),i10=H.findIndex((y,i)=>i>1&&Math.abs(y)<.1*Math.abs(H[1]));
 P.plot(el,[P.B(t,x,'input',C.dusk),P.L(t,H,'hidden state h',C.rose,{mode:'lines+markers'})],{xaxis:{title:'time step'},yaxis:{range:[-1.1,1.1]}});
 info.innerHTML=P.kv([['h after step 1',P.f(H[1],3)],['h after step 5',P.f(H[5],3),1],['steps until memory < 10%',v.seq==='spike'?(i10>0?i10-1:'> 38'):'—']]);
})}},

{id:'lstm-gru',m:'dl',t:'LSTM and GRU',
why:R`The LSTM fixes the fading memory of RNNs with a separate <b>cell state</b>, a conveyor belt that information rides along with only small, deliberate edits. Three <b>gates</b> (values between 0 and 1) control it: the forget gate decides what to keep, the input gate what to write, the output gate what to reveal. Because the cell is updated by addition, gradients can travel back over hundreds of steps. The GRU is a lighter version with two gates.`,
ex:R`<p>Taking notes in a long lecture: you keep key points (forget gate near 1), add new ones when something important is said (input gate opens), and look at your notes only when answering a question (output gate).</p>`,
steps:[R`Cell update: \(c_t=f_t\odot c_{t-1}+i_t\odot\tilde c_t\).`,R`With forget gate \(f=0.95\), a stored value keeps 95% per step: after 20 steps \(0.95^{20}=0.36\) remains.`,R`A plain RNN with \(w_h=0.5\): after 20 steps \(0.5^{20}\approx10^{-6}\). Gone.`,R`The network learns when to set \(f\approx1\) (hold) and when to set it near 0 (wipe the slate at the end of a sentence).`,R`GRU merges forget and input into one update gate \(z\): \(h_t=(1-z_t)h_{t-1}+z_t\tilde h_t\).`],
f:[R`f_t=\sigma(W_f[h_{t-1},x_t]+b_f)\quad i_t=\sigma(\cdot)\quad o_t=\sigma(\cdot)\quad \tilde c_t=\tanh(\cdot)\quad c_t=f_tc_{t-1}+i_t\tilde c_t\quad h_t=o_t\tanh(c_t)`],
code:R`import torch.nn as nn
lstm = nn.LSTM(input_size=10, hidden_size=64, num_layers=2, batch_first=True)
gru = nn.GRU(input_size=10, hidden_size=64, batch_first=True)`,
note:'A single event at step 1, then silence. How much of it does each model still remember? (Log scale.)',
viz(box,P){P.ctl(box,[{k:'f',l:'LSTM forget gate f',min:.5,max:.999,step:.001,v:.95},{k:'wh',l:'RNN memory weight w_h',min:.1,max:.99,step:.01,v:.5}],(v,el,info)=>{
 const t=P.range(61),lstm=t.map(k=>k<1?0:v.f**(k-1)),rnn=[0];let h=0;for(let k=1;k<=60;k++){h=Math.tanh(v.wh*h+(k===1?1:0));rnn.push(Math.abs(h)/Math.tanh(1))}
 P.plot(el,[P.L(t,lstm,'LSTM cell state',C.teal,{line:{width:3}}),P.L(t,rnn,'plain RNN',C.rose,{line:{width:3}})],{xaxis:{title:'steps since the event'},yaxis:{type:'log',range:[-8,.1],title:'share remembered'}});
 info.innerHTML=P.kv([['LSTM after 20 steps',P.f(100*lstm[21],1)+'%',1],['RNN after 20 steps',rnn[21]<1e-4?rnn[21].toExponential(1):P.f(100*rnn[21],2)+'%'],['LSTM after 60',P.f(100*lstm[60],2)+'%']]);
})}},

{id:'embeddings',m:'dl',t:'Word embeddings',
why:R`An embedding maps each word (or product, user, song) to a short dense vector so that similar things sit close together. They are learned from context: word2vec trains a network to predict a word's neighbours, so words used in similar contexts end up with similar vectors. Directions take on meaning, which allows vector arithmetic such as king − man + woman ≈ queen.`,
ex:R`<p>Spotify-style recommenders embed songs: tracks that appear in the same playlists get nearby vectors, so "more like this" is a nearest-neighbour search. Search engines embed queries and pages to match meaning rather than exact words.</p>`,
steps:[R`Toy 3D vectors (royalty, masculinity, adulthood): king = (0.9, 0.9, 0.9), man = (0, 0.9, 0.85), woman = (0, −0.9, 0.85).`,R`king − man = (0.9, 0, 0.05): roughly "royalty".`,R`Add woman: (0.9, −0.9, 0.9).`,R`Nearest word by cosine similarity: queen = (0.9, −0.9, 0.9). Exact match.`,R`Real embeddings have 100 to 4,000 dimensions and are learned, not hand-set; their axes do not have tidy names, but directions still carry meaning.`],
f:[R`\text{word2vec (skip-gram): }\max\sum_t\sum_{-c\le j\le c,\,j\neq0}\log p(w_{t+j}\mid w_t)\qquad \text{sim}(a,b)=\frac{a\cdot b}{\|a\|\|b\|}`],
code:R`from gensim.models import Word2Vec
m = Word2Vec(sentences, vector_size=100, window=5, min_count=2)
print(m.wv.most_similar(positive=["king", "woman"], negative=["man"]))`,
note:'Hand-made 3D vectors for illustration. Rose arrow: from the first word to the analogy result. Drag to rotate.',
viz(box,P){const W={man:[0,.9,.85],woman:[0,-.9,.85],boy:[0,.9,.1],girl:[0,-.9,.1],father:[.15,.85,1],mother:[.15,-.85,1],son:[.15,.85,.2],daughter:[.15,-.85,.2],king:[.9,.9,.9],queen:[.9,-.9,.9],prince:[.85,.9,.15],princess:[.85,-.9,.15]},ks=Object.keys(W),cos=(a,b)=>P.sum(a.map((t,i)=>t*b[i]))/Math.hypot(...a)/Math.hypot(...b);
P.ctl(box,[{k:'q',l:'Analogy',opt:[['king,man,woman','king − man + woman'],['prince,boy,girl','prince − boy + girl'],['father,man,boy','father − man + boy'],['queen,mother,father','queen − mother + father'],['son,boy,girl','son − boy + girl']]}],(v,el,info)=>{
 const [a,b,c]=v.q.split(','),t=W[a].map((x,i)=>x-W[b][i]+W[c][i]),best=ks.filter(k=>![a,b,c].includes(k)).map(k=>[k,cos(W[k],t)]).sort((x,y)=>y[1]-x[1]);
 P.plot(el,[{type:'scatter3d',mode:'markers+text',x:ks.map(k=>W[k][0]),y:ks.map(k=>W[k][1]),z:ks.map(k=>W[k][2]),text:ks,textfont:{color:'#fff',size:12},marker:{size:6,color:ks.map(k=>k===best[0][0]?C.rose:[a,b,c].includes(k)?C.sun:C.teal)}},{type:'scatter3d',mode:'lines',x:[W[a][0],t[0]],y:[W[a][1],t[1]],z:[W[a][2],t[2]],line:{color:C.rose,width:6}}],{showlegend:false,scene:{xaxis:{title:'royalty'},yaxis:{title:'masculinity'},zaxis:{title:'adulthood'},camera:{eye:{x:1.6,y:1.2,z:.8}}}});
 info.innerHTML=P.kv([['result vector','('+t.map(x=>P.f(x)).join(', ')+')'],['nearest word',best[0][0],1],['cosine similarity',P.f(best[0][1],3)]]);
},{h:440})}},

{id:'attention',m:'dl',t:'Attention',
why:R`Attention lets every word look at every other word and decide how much to borrow from each. Each token makes a <b>query</b> ("what am I looking for?"), a <b>key</b> ("what do I contain?") and a <b>value</b> ("what do I pass on?"). Query–key dot products, scaled and passed through softmax, become weights; the output is the weighted mix of values. This is how "it" can link to "animal" many words back.`,
ex:R`<p>"The animal didn't cross the street because it was tired." When the model processes "it", attention puts most of its weight on "animal", so "it" picks up the meaning of the animal and not the street.</p>`,
steps:[R`Query \(q=(1,0)\). Keys \(k_1=(1,0)\), \(k_2=(0,1)\), \(k_3=(1,1)\).`,R`Scores \(q\cdot k\): 1, 0, 1. Divide by \(\sqrt{d}=\sqrt2\): 0.707, 0, 0.707.`,R`Softmax: \(e^{0.707}=2.03\), \(e^0=1\) → weights 0.40, 0.20, 0.40.`,R`Values \(v_1=(1,0)\), \(v_2=(0,1)\), \(v_3=(1,1)\). Output \(=0.40v_1+0.20v_2+0.40v_3=(0.80,\,0.60)\).`,R`Multi-head attention runs several of these in parallel with different learned projections, each free to track a different relationship (grammar, coreference, position).`],
f:[R`\text{Attention}(Q,K,V)=\text{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V`],
code:R`import torch.nn.functional as F
out = F.scaled_dot_product_attention(Q, K, V)   # Q, K, V: [batch, heads, tokens, d]
mha = torch.nn.MultiheadAttention(embed_dim=512, num_heads=8)`,
note:'Hand-made query and key vectors for illustration, not a trained model. Each row is one word asking "who should I listen to?"; brighter cells mean more attention.',
viz(box,P){const tok=['The','animal',"didn't",'cross','the','street','because','it','was','tired'],K=[[0,0,0,0,1,0],[1,0,0,0,0,.3],[0,0,0,.6,.4,0],[0,.3,0,1,0,0],[0,0,0,0,1,0],[0,1,0,0,0,0],[0,0,0,0,1,0],[.4,0,1,0,0,0],[0,0,0,.4,.6,0],[.5,0,0,0,0,1]],Q=[[.5,.5,0,0,0,0],[0,0,0,1,0,.5],[0,0,0,1,0,0],[.6,.6,0,0,0,0],[0,1,0,0,0,0],[0,0,0,1,0,0],[0,0,0,.5,0,.5],[1,0,0,0,0,.3],[0,0,1,0,0,1],[1,0,.6,0,0,0]];
P.ctl(box,[{k:'q',l:'Query word',opt:tok.map((t,i)=>[String(i),t+(i===4?' (2nd)':'')]),v:'7'},{k:'T',l:'Sharpness (1 / temperature)',min:.2,max:8,step:.1,v:4}],(v,[a,b],info)=>{
 const A=Q.map(q=>{const s=K.map(k=>v.T*P.sum(q.map((x,i)=>x*k[i]))),m=Math.max(...s),e=s.map(x=>Math.exp(x-m)),z=P.sum(e);return e.map(x=>x/z)}),qi=+v.q,row=A[qi],top=row.indexOf(Math.max(...row)),lab=tok.map((t,i)=>i===4?'the ':t);
 P.plot(a,[{type:'heatmap',z:A,x:lab,y:lab,colorscale:CS,zmin:0,zmax:1,showscale:false,xgap:1,ygap:1}],{yaxis:{autorange:'reversed',title:'query'},xaxis:{title:'key',tickangle:-40},margin:{l:70,r:10,t:10,b:80},shapes:[{type:'rect',x0:-.5,x1:9.5,y0:qi-.5,y1:qi+.5,line:{color:C.sun,width:2}}]});
 P.plot(b,[P.B(lab,row,'',row.map((_,i)=>i===top?C.rose:C.dusk))],{showlegend:false,yaxis:{range:[0,1],title:'attention weight'},xaxis:{tickangle:-40},margin:{l:50,r:10,t:10,b:80}});
 info.innerHTML=P.kv([['"'+tok[qi]+'" attends most to','"'+tok[top]+'"',1],['weight',P.f(row[top],3)]]);
},{n:2,h:340})}},

{id:'transformers',m:'dl',t:'Transformers',
why:R`The transformer is the architecture behind GPT, Claude, BERT and modern vision models. Tokens become vectors, a <b>positional encoding</b> marks their order, then a stack of identical blocks follows: multi-head self-attention, then a small feed-forward network, each wrapped in a residual connection and layer normalisation. Unlike an RNN, every token is processed in parallel, which suits GPUs. Decoder models such as GPT add a causal mask so each token sees only earlier ones.`,
ex:R`<p>GPT-2 small (2019) has 12 blocks with width 768 and about 124 million parameters. Embeddings take 50,257 × 768 ≈ 38.6M; each block about 7.1M; 12 blocks ≈ 85M.</p>`,
steps:[R`Tokenise the text and look up each token's embedding vector (width \(d\)).`,R`Add positional encodings. Sinusoidal version: position 1, dimension 0 gets \(\sin(1)=0.841\); dimension 1 gets \(\cos(1)=0.540\). Each dimension pair oscillates at its own frequency.`,R`Each block: \(x\leftarrow x+\text{Attention}(\text{LN}(x))\), then \(x\leftarrow x+\text{FFN}(\text{LN}(x))\).`,R`Parameters per block ≈ \(12d^2\): \(4d^2\) for the Q, K, V and output projections, \(8d^2\) for the feed-forward layer (hidden width \(4d\)).`,R`The final vector of each position goes through a linear layer and softmax over the vocabulary to predict the next token.`],
f:[R`PE_{(pos,2i)}=\sin\!\Big(\frac{pos}{10000^{2i/d}}\Big)\quad PE_{(pos,2i+1)}=\cos\!\Big(\frac{pos}{10000^{2i/d}}\Big)\qquad \text{params/block}\approx12d^2`],
code:R`import torch.nn as nn
layer = nn.TransformerEncoderLayer(d_model=512, nhead=8, dim_feedforward=2048, batch_first=True)
encoder = nn.TransformerEncoder(layer, num_layers=6)`,
viz(box,P){P.ctl(box,[{k:'d',l:'Model width d',min:64,max:1024,step:64,v:768},{k:'L',l:'Blocks',min:1,max:48,v:12}],(v,[a,b],info)=>{
 const pos=50,dims=Math.min(v.d,128),z=P.range(pos).map(p=>P.range(dims).map(i=>{const k=Math.floor(i/2),w=p/10000**(2*k/v.d);return i%2?Math.cos(w):Math.sin(w)}));
 P.plot(a,[{type:'heatmap',z,colorscale:CS2,zmin:-1,zmax:1,showscale:false}],{xaxis:{title:'embedding dimension'+(v.d>128?' (first 128)':'')},yaxis:{title:'position in sentence',autorange:'reversed'},title:{text:'positional encoding',font:{size:13}}});
 const emb=50257*v.d,blk=12*v.d*v.d*v.L,tot=emb+blk;
 P.plot(b,[P.B(['token embeddings','transformer blocks'],[emb/1e6,blk/1e6],'',[C.teal,C.rose],{text:[P.f(emb/1e6,1)+'M',P.f(blk/1e6,1)+'M'],textposition:'outside'})],{showlegend:false,yaxis:{title:'parameters (millions)'},title:{text:'parameter count (vocab 50,257)',font:{size:13}}});
 info.innerHTML=P.kv([['total parameters',P.f(tot/1e6,1)+' million',1],['per block',P.f(12*v.d*v.d/1e6,2)+' million']]);
},{n:2,h:340})}},

{id:'autoencoders',m:'dl',t:'Autoencoders and VAEs',
why:R`An autoencoder squeezes its input through a narrow <b>bottleneck</b> (the encoder) and then tries to rebuild it (the decoder). Trained only to reconstruct, it is forced to learn the most important structure of the data. Uses: compression, denoising, and anomaly detection (things it never saw reconstruct badly). A linear autoencoder learns the same subspace as PCA. A <b>variational</b> autoencoder (VAE) makes the bottleneck a probability distribution, so you can sample new data from it.`,
ex:R`<p>A factory trains an autoencoder on sensor readings from healthy machines. When a bearing starts to fail, its readings no longer match anything the model learned; the reconstruction error jumps and an alert fires.</p>`,
steps:[R`Encoder: 784 pixels → 32 numbers. Decoder: 32 → 784. That is 24.5× compression.`,R`Loss: reconstruction error, e.g. mean squared error between input and output.`,R`After training, typical inputs reconstruct with low error.`,R`For anomaly detection, set a threshold on reconstruction error (for example the 99th percentile on normal data).`,R`VAE: the encoder outputs a mean and variance; a code is sampled from them; the loss adds a KL term that keeps codes close to a standard normal, so random codes decode into plausible data.`],
f:[R`\min_{\phi,\theta}\ \|x-g_\theta(f_\phi(x))\|^2\qquad \text{VAE: }\ \mathcal L=\mathbb E\big[\|x-\hat x\|^2\big]+\beta\,D_{KL}\big(q(z\mid x)\,\|\,\mathcal N(0,I)\big)`],
code:R`import torch.nn as nn
enc = nn.Sequential(nn.Linear(784, 128), nn.ReLU(), nn.Linear(128, 32))
dec = nn.Sequential(nn.Linear(32, 128), nn.ReLU(), nn.Linear(128, 784))
loss = ((dec(enc(x)) - x) ** 2).mean()`,
note:'3D points lying near a tilted sheet, plus a few odd ones (diamonds). With a bottleneck of 2, each point is rebuilt on the sheet (white lines show the error); the odd points have long lines.',
viz(box,P){const r=P.rng(6),X=[],odd=[];for(let i=0;i<200;i++){const u=2*P.randn(r),w=1.2*P.randn(r);X.push([u+.2*w,.6*u-w,.5*u+.4*w+.15*P.randn(r)]);odd.push(0)}[[2,-2,3],[-2,2,-2.5],[0,0,2.8],[3,2,-1]].forEach(p=>{X.push(p);odd.push(1)});
const m=[0,1,2].map(j=>P.mean(X.map(x=>x[j]))),Xc=X.map(x=>x.map((t,j)=>t-m[j]));let A=[0,1,2].map(i=>[0,1,2].map(j=>P.mean(Xc.map(x=>x[i]*x[j])))),V=[];for(let k=0;k<3;k++){let u=[1,.5+k,.3];for(let it=0;it<200;it++){const w=A.map(rw=>P.sum(rw.map((t,j)=>t*u[j]))),n=Math.hypot(...w)||1;u=w.map(t=>t/n)}const l=P.sum(u.map((t,i)=>t*P.sum(A[i].map((s,j)=>s*u[j]))));V.push(u);A=A.map((rw,i)=>rw.map((t,j)=>t-l*u[i]*u[j]))}
P.ctl(box,[{k:'k',l:'Bottleneck size',min:1,max:3,v:2}],(v,el,info)=>{
 const rec=Xc.map(x=>{const z=V.slice(0,v.k).map(u=>P.sum(u.map((t,j)=>t*x[j])));return[0,1,2].map(j=>m[j]+P.sum(z.map((c,k)=>c*V[k][j])))}),err=X.map((x,i)=>Math.hypot(...x.map((t,j)=>t-rec[i][j]))),lx=[],ly=[],lz=[];X.forEach((x,i)=>{lx.push(x[0],rec[i][0],null);ly.push(x[1],rec[i][1],null);lz.push(x[2],rec[i][2],null)});
 const thr=P.q(err.filter((_,i)=>!odd[i]),.99);
 P.plot(el,[{type:'scatter3d',mode:'lines',x:lx,y:ly,z:lz,line:{color:'rgba(255,255,255,.55)',width:2}},{type:'scatter3d',mode:'markers',x:X.map(x=>x[0]),y:X.map(x=>x[1]),z:X.map(x=>x[2]),marker:{size:X.map((_,i)=>odd[i]?7:3),symbol:X.map((_,i)=>odd[i]?'diamond':'circle'),color:err.map(e=>e>thr&&v.k<3?C.rose:C.teal)}}],{showlegend:false,scene:{aspectmode:'data',camera:{eye:{x:1.5,y:-1.5,z:.8}}}});
 info.innerHTML=P.kv([['mean reconstruction error',P.f(P.mean(err.filter((_,i)=>!odd[i])),3)],['odd points flagged',err.filter((e,i)=>odd[i]&&e>thr).length+' / 4',1],['normal points flagged',err.filter((e,i)=>!odd[i]&&e>thr).length]]);
},{h:430})}},

{id:'gans',m:'dl',t:'Generative adversarial networks (GANs)',
why:R`A GAN is two networks in a contest. The <b>generator</b> turns random noise into fake samples; the <b>discriminator</b> tries to tell fakes from real data. Each improves by beating the other, until the fakes are good enough that the best discriminator can only guess (50/50). GANs gave us photorealistic faces (StyleGAN). They are notoriously unstable and prone to <b>mode collapse</b>, producing only a few kinds of output; diffusion models have largely taken over image generation.`,
ex:R`<p>A forger and an art inspector. The forger's first paintings are crude and easily caught. Each rejection teaches the forger what gave them away, and each better forgery teaches the inspector to look closer, until the inspector can no longer tell.</p>`,
steps:[R`The discriminator \(D\) maximises \(\log D(x_{\text{real}})+\log(1-D(G(z)))\).`,R`The generator \(G\) tries to make \(D(G(z))\) large (in practice it maximises \(\log D(G(z))\)).`,R`For a fixed generator, the best discriminator is \(D^*(x)=\frac{p_{\text{data}}(x)}{p_{\text{data}}(x)+p_g(x)}\).`,R`If the generator matches the data exactly, \(D^*=0.5\) everywhere: it can only guess.`,R`Mode collapse: if the generator covers only one hump of a two-humped distribution, \(D^*\) stays far from 0.5 on the missing hump.`],
f:[R`\min_G\max_D\ \mathbb E_{x\sim p_{\text{data}}}[\log D(x)]+\mathbb E_{z\sim p_z}[\log(1-D(G(z)))]`],
code:R`# one training step
d_loss = bce(D(real), ones) + bce(D(G(z).detach()), zeros)
g_loss = bce(D(G(z)), ones)`,
note:'An illustration of where training is heading, not a live GAN: slide training progress to move the generator’s distribution. The yellow curve is the best possible discriminator for that generator.',
viz(box,P){const pd=x=>.5*P.npdf(x,-2,.6)+.5*P.npdf(x,2,.8);P.ctl(box,[{k:'t',l:'Training progress',min:0,max:1,step:.02,v:.3},{k:'mc',l:'Outcome',opt:[['good','Healthy training'],['collapse','Mode collapse']]}],(v,el,info)=>{
 const t=v.t,pg=v.mc==='good'?x=>(1-t)*P.npdf(x,0,.5)+t*pd(x)+1e-12:x=>P.npdf(x,(1-t)*0+t*2,(1-t)*.5+t*.8)+1e-12,xs=P.ls(-5,5,400),D=xs.map(x=>pd(x)/(pd(x)+pg(x))),dx=xs[1]-xs[0];
 let js=0;xs.forEach(x=>{const a=pd(x),b=pg(x),m=(a+b)/2;if(a>1e-12)js+=.5*a*Math.log(a/m)*dx;if(b>1e-12)js+=.5*b*Math.log(b/m)*dx});
 P.plot(el,[P.L(xs,xs.map(pd),'real data',C.teal,{fill:'tozeroy',fillcolor:'rgba(111,214,196,.2)'}),P.L(xs,xs.map(pg),'generator',C.rose,{fill:'tozeroy',fillcolor:'rgba(255,143,163,.2)'}),P.L(xs,D,'best discriminator D*(x)',C.sun,{yaxis:'y2'})],{yaxis:{title:'density'},yaxis2:{overlaying:'y',side:'right',range:[0,1.05],title:'D*',color:C.sun,showgrid:false}});
 info.innerHTML=P.kv([['JS divergence (0 = indistinguishable)',P.f(js,3),1],['D* at x = −2 (left hump)',P.f(D[xs.findIndex(x=>x>=-2)],2)]]);
},{h:340})}},

{id:'transfer-learning',m:'dl',t:'Transfer learning and fine-tuning',
why:R`Training a big network from scratch needs huge data and compute. Transfer learning reuses a network already trained on a large dataset (ImageNet for images, web text for language). Early layers learn generic features (edges, textures, grammar) that carry over. Freeze them, replace and train only the final layer (the <b>head</b>) on your small dataset, then optionally <b>fine-tune</b> the top layers with a low learning rate.`,
ex:R`<p>A farm cooperative wants to spot 5 plant diseases from leaf photos but has only 500 images. Starting from an ImageNet-trained ResNet-50 (25.6M parameters) and training just a new head (2,048 × 5 + 5 = 10,245 parameters) gets a working model in minutes.</p>`,
steps:[R`Load a pretrained model.`,R`Replace the head: ResNet-50's original 1,000-class layer (2,048 × 1,000 + 1,000 = 2,049,000 parameters) becomes a 5-class layer.`,R`Freeze the backbone (no gradient updates), train the head for a few epochs.`,R`Unfreeze the top block or two and train again with a learning rate around 10× smaller, so the pretrained features are adjusted, not destroyed.`,R`Use the same input preprocessing (size, normalisation) the model was pretrained with.`],
code:R`import torchvision, torch.nn as nn
m = torchvision.models.resnet50(weights="IMAGENET1K_V2")
for p in m.parameters(): p.requires_grad = False
m.fc = nn.Linear(2048, 5)   # only this layer trains`,
note:'A small example CNN for 64 × 64 colour images and 5 classes, with exact parameter counts. Unfreeze layers from the top and watch the trainable share grow.',
viz(box,P){const L=[['conv1 3→32',896],['conv2 32→64',18496],['conv3 64→128',73856],['conv4 128→256',295168],['head 256→5',1285]];P.ctl(box,[{k:'u',l:'Conv layers unfrozen (from the top)',min:0,max:4,v:0}],(v,el,info)=>{
 const tr=L.map((l,i)=>i===4||i>=4-v.u),tot=P.sum(L.map(l=>l[1])),trn=P.sum(L.filter((_,i)=>tr[i]).map(l=>l[1]));
 P.plot(el,[P.B(L.map(l=>l[1]),L.map(l=>l[0]),'',tr.map(t=>t?C.rose:'rgba(143,122,168,.5)'),{orientation:'h',text:L.map((l,i)=>l[1].toLocaleString()+(tr[i]?' trainable':' frozen')),textposition:'outside'})],{showlegend:false,xaxis:{type:'log',title:'parameters (log scale)',range:[2.5,6.2]},yaxis:{autorange:'reversed'},margin:{l:110,r:20,t:10,b:40}});
 info.innerHTML=P.kv([['trainable parameters',trn.toLocaleString(),1],['of total',tot.toLocaleString()],['share',P.f(100*trn/tot,2)+'%']]);
},{h:320})}}
);
}
