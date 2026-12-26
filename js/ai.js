{
const words=s=>s.toLowerCase().match(/[a-z']+/g)||[];
const STOP=new Set('the a an of to and in is are for on with be by at it this that or as from can your you we our'.split(' '));
const tfidf=docs=>{const toks=docs.map(d=>words(d).filter(w=>!STOP.has(w))),vocab=[...new Set(toks.flat())].sort(),N=docs.length,idf=Object.fromEntries(vocab.map(w=>[w,Math.log((1+N)/(1+toks.filter(t=>t.includes(w)).length))+1]));return{vocab,idf,vec:t=>{const ws=words(t).filter(w=>!STOP.has(w));return vocab.map(w=>ws.filter(x=>x===w).length/(ws.length||1)*idf[w])}}};
const cos=(a,b)=>{const d=P.sum(a.map((x,i)=>x*b[i])),n=Math.hypot(...a)*Math.hypot(...b);return n?d/n:0};

T.push(
{id:'tokenization',m:'ai',t:'Tokenisation and BPE',
why:R`Language models do not read letters or whole words; they read <b>tokens</b>, chunks of text from a fixed vocabulary of about 30,000 to 200,000. <b>Byte-pair encoding</b> builds that vocabulary by starting from single characters and repeatedly merging the most frequent adjacent pair. Common words become one token, rare words split into pieces, so any text can be represented. Token counts drive cost and context limits.`,
ex:R`<p>"unbelievably" might become "un" + "believ" + "ably". A model that has never seen the whole word still knows its parts. In English, one token is roughly three-quarters of a word on average.</p>`,
steps:[R`Corpus: "low low low lower lowest". Start with characters: ${tok('l|o|w')}, ${tok('l|o|w|e|r')}, ${tok('l|o|w|e|s|t')}.`,R`Count adjacent pairs across the corpus: ${tok('l|o')} appears 5 times, ${tok('o|w')} 5 times, ${tok('w|e')} twice, and so on.`,R`Merge the most frequent pair, ${tok('l|o')} → ${tok('lo')}. Words become ${tok('lo|w')}, ${tok('lo|w|e|r')} and so on.`,R`Count again: ${tok('lo|w')} appears 5 times → merge to ${tok('low')}.`,R`Continue until the vocabulary reaches its target size. To tokenise new text, apply the learned merges in the same order.`],
code:R`import tiktoken
enc = tiktoken.get_encoding("cl100k_base")
ids = enc.encode("Tokenisation is surprisingly fun!")
print(len(ids), [enc.decode([i]) for i in ids])`,
note:'BPE learned on the text you type. Each coloured chip is one token. Slide the merges to grow the vocabulary.',
viz(box,P){P.ctl(box,[{k:'s',l:'Text to learn from and tokenise',text:'the lower lowest lowly flower flows slower and the newest newer news flows lower'},{k:'m',l:'Number of merges',min:0,max:40,v:12}],(v,el,info)=>{
 const ws=v.s.toLowerCase().split(/\s+/).filter(Boolean).slice(0,200);let seqs=ws.map(w=>[...w]);const counts=[seqs.flat().length],merges=[];
 for(let k=0;k<40;k++){const c={};seqs.forEach(s=>{for(let i=0;i<s.length-1;i++){const p=s[i]+'\u0001'+s[i+1];c[p]=(c[p]||0)+1}});const best=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];if(!best||best[1]<2)break;const [a,b]=best[0].split('\u0001');merges.push(a+b);seqs=seqs.map(s=>{const o=[];for(let i=0;i<s.length;i++){if(i<s.length-1&&s[i]===a&&s[i+1]===b){o.push(a+b);i++}else o.push(s[i])}return o});counts.push(seqs.flat().length);if(k+1===v.m)break}
 const used=Math.min(v.m,merges.length);let cur=ws.map(w=>[...w]);for(const mg of merges.slice(0,used)){cur=cur.map(s=>{const o=[];for(let i=0;i<s.length;i++){if(i<s.length-1&&s[i]+s[i+1]===mg){o.push(mg);i++}else o.push(s[i])}return o})}
 P.plot(el,[P.L(P.range(counts.length),counts,'tokens',C.teal,{mode:'lines+markers'}),P.S([used],[counts[used]],'',C.rose,{marker:{size:13}})],{showlegend:false,xaxis:{title:'merges learned'},yaxis:{title:'total tokens in text',rangemode:'tozero'}});
 const chips=cur.slice(0,40).map(s=>s.map((t,i)=>`<span style="display:inline-block;padding:2px 6px;margin:2px 1px;border-radius:6px;background:${PAL[(t.length+i)%5]}33;color:#fff;font-size:15px">${P.esc(t)}</span>`).join('')).join(' ');
 info.innerHTML=P.kv([['characters',ws.join('').length],['tokens now',counts[used],1],['last merges',P.esc(merges.slice(Math.max(0,used-4),used).join(', ')||'none')]])+`<p>${chips}</p>`;
},{h:260})}},

{id:'llm-generation',m:'ai',t:'How large language models generate text',
why:R`A large language model is a transformer trained on trillions of tokens to do one thing: predict a probability for every possible next token given all the text so far. To generate, it picks a token from that distribution, appends it, and repeats. <b>Temperature</b> sharpens or flattens the distribution; <b>top-k</b> and <b>top-p</b> cut off unlikely tokens. Instruction tuning and preference training then turn the raw predictor into a helpful assistant.`,
ex:R`<p>After "The cat sat on the", a model might give "mat" 40%, "sofa" 20%, "floor" 17%. At temperature 0 it always says "mat"; at higher temperature it sometimes says "roof", and rarely something odd.</p>`,
steps:[R`The model outputs raw scores (logits) for every token, say (2, 1, 0) for three candidates.`,R`Temperature T divides the logits before softmax. T = 1: probabilities 0.665, 0.245, 0.090.`,R`T = 0.5 → logits (4, 2, 0) → 0.867, 0.117, 0.016. Sharper, more predictable.`,R`T = 2 → logits (1, 0.5, 0) → 0.506, 0.307, 0.186. Flatter, more varied.`,R`Top-k keeps only the k most likely tokens and renormalises. Top-p keeps the smallest set whose probabilities add to p.`,R`Training loss is the cross-entropy of the true next token, averaged over every position of every document.`],
f:[R`p(x_t=i\mid x_{<t})=\frac{e^{z_i/T}}{\sum_je^{z_j/T}}\qquad \mathcal L=-\sum_t\log p(x_t\mid x_{<t})`],
code:R`from transformers import pipeline
gen = pipeline("text-generation", model="gpt2")
print(gen("The cat sat on the", max_new_tokens=5, do_sample=True,
          temperature=0.7, top_k=50))`,
note:'Illustrative logits, hand-set rather than from a real model.',
viz(box,P){const W=['mat','sofa','floor','roof','keyboard','windowsill','moon','idea'],Z=[3.2,2.5,2.3,1.6,1.2,1.1,-.5,-1.5];let seed=1,samp=[];
P.ctl(box,[{k:'T',l:'Temperature',min:.05,max:3,step:.05,v:1},{k:'k',l:'Top-k',min:1,max:8,v:8},{btn:'Sample 12 times',k:'s',pri:1}],(v,el,info,ev)=>{
 const ord=Z.map((z,i)=>[z,i]).sort((a,b)=>b[0]-a[0]).slice(0,v.k).map(x=>x[1]),e=Z.map((z,i)=>ord.includes(i)?Math.exp(z/v.T):0),s=P.sum(e),p=e.map(x=>x/s);
 if(ev==='s'){seed++;const r=P.rng(seed);samp=P.range(12).map(()=>{let u=r(),i=0;while(u>p[i]&&i<7){u-=p[i];i++}return W[i]})}
 P.plot(el,[P.B(W,p,'',p.map((x,i)=>i===p.indexOf(Math.max(...p))?C.rose:C.dusk),{text:p.map(x=>x>.005?(100*x).toFixed(1)+'%':''),textposition:'outside'})],{showlegend:false,yaxis:{range:[0,1.08],title:'P(next word)'},title:{text:'The cat sat on the …',font:{size:14}}});
 const H=-P.sum(p.filter(x=>x>0).map(x=>x*Math.log2(x)));
 info.innerHTML=P.kv([['most likely',W[p.indexOf(Math.max(...p))]+' '+P.f(100*Math.max(...p),1)+'%',1],['entropy',P.f(H,2)+' bits']])+(samp.length?`<p>Samples: ${samp.join(', ')}</p>`:'');
})}},

{id:'fine-tuning-rlhf',m:'ai',t:'Fine-tuning, RLHF and LoRA',
why:R`A pretrained language model is a brilliant autocomplete, not an assistant. <b>Supervised fine-tuning</b> trains it further on examples of good instruction–response pairs. <b>Preference tuning</b> then teaches it which of two answers people prefer: in RLHF a reward model learns from human rankings and the language model is optimised against it; DPO skips the reward model and learns from the preference pairs directly. <b>LoRA</b> makes fine-tuning cheap by freezing the original weights and learning a small low-rank update.`,
ex:R`<p>A company adapts an open model to answer in its support style. Full fine-tuning of a 7-billion-parameter model needs many GPUs; LoRA with rank 8 trains well under 1% of the parameters and fits on one GPU.</p>`,
steps:[R`Pretrain on web-scale text (next-token prediction).`,R`Supervised fine-tuning on curated (prompt, ideal answer) pairs.`,R`Collect preferences: for a prompt, people rank two model answers.`,R`RLHF: fit a reward model to those rankings, then optimise the language model to score well, with a penalty for drifting too far from the original.`,R`LoRA: instead of updating a \(d\times d\) matrix \(W\), learn \(\Delta W=BA\) with \(B: d\times r\), \(A: r\times d\). For \(d=4096\), \(r=8\): \(2\times4096\times8=65{,}536\) parameters instead of 16.8 million (0.39%).`],
f:[R`W'=W+\Delta W=W+BA,\quad B\in\mathbb R^{d\times r},\ A\in\mathbb R^{r\times d},\ r\ll d\qquad \text{DPO: }-\log\sigma\!\Big(\beta\log\tfrac{\pi(y_w|x)}{\pi_{\text{ref}}(y_w|x)}-\beta\log\tfrac{\pi(y_l|x)}{\pi_{\text{ref}}(y_l|x)}\Big)`],
code:R`from peft import LoraConfig, get_peft_model
cfg = LoraConfig(r=8, lora_alpha=16, target_modules=["q_proj", "v_proj"])
model = get_peft_model(base_model, cfg)
model.print_trainable_parameters()`,
note:'Left: parameters to train for one d × d weight matrix. Right: a 24 × 24 update built from rank r (random sample values): low rank means it is made of only r independent patterns.',
viz(box,P){P.ctl(box,[{k:'d',l:'Matrix width d',min:256,max:8192,step:256,v:4096},{k:'r',l:'LoRA rank r',min:1,max:64,v:8}],(v,[a,b],info)=>{
 const full=v.d*v.d,lora=2*v.d*v.r;
 P.plot(a,[P.B(['full fine-tune','LoRA'],[full,lora],'',[C.dusk,C.rose],{text:[full.toLocaleString(),lora.toLocaleString()],textposition:'outside'})],{showlegend:false,yaxis:{type:'log',title:'trainable parameters'}});
 const g=P.rng(3),n=24,rr=Math.min(v.r,n),B=P.range(n).map(()=>P.range(rr).map(()=>P.randn(g))),A=P.range(rr).map(()=>P.range(n).map(()=>P.randn(g)));
 P.plot(b,[{type:'heatmap',z:B.map(br=>P.range(n).map(j=>P.sum(br.map((x,k)=>x*A[k][j])))),colorscale:CS2,zmid:0,showscale:false}],{xaxis:{visible:false},yaxis:{visible:false,scaleanchor:'x'},margin:{l:4,r:4,t:4,b:4}});
 info.innerHTML=P.kv([['LoRA share',P.f(100*lora/full,3)+'%',1],['saving',P.f(full/lora,0)+'× fewer']]);
},{n:2,h:320})}},

{id:'tf-idf',m:'ai',t:'Bag of words and TF-IDF',
why:R`The simplest way to turn text into numbers: count words. A <b>bag of words</b> ignores order and records how often each word appears. <b>TF-IDF</b> then down-weights words that appear in many documents ("the", "data") and up-weights distinctive ones. Compare documents with cosine similarity. It is fast, transparent, and still a strong baseline for search and classification.`,
ex:R`<p>In a pile of support tickets, "refund" appearing in one ticket is informative; "please" appearing in every ticket is not. TF-IDF captures exactly that.</p>`,
steps:[R`Documents: d1 "cat sat mat", d2 "cat ate fish", d3 "dog sat log".`,R`Term frequency in d1: each word 1/3.`,R`Inverse document frequency: idf(cat) = ln(3/2) = 0.405 (in 2 docs), idf(mat) = ln(3/1) = 1.099 (in 1 doc).`,R`TF-IDF(mat, d1) = 1/3 × 1.099 = 0.366; TF-IDF(cat, d1) = 1/3 × 0.405 = 0.135. "mat" is what makes d1 special.`,R`scikit-learn uses a smoothed idf, \(\ln\frac{1+N}{1+df}+1\), and normalises each vector to length 1. The chart uses the same smoothing.`],
f:[R`\text{tfidf}(t,d)=\text{tf}(t,d)\times\log\frac{N}{\text{df}(t)}`],
code:R`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
X = TfidfVectorizer().fit_transform(docs)
print(cosine_similarity(X))`,
viz(box,P){const docs=['cats chase mice and cats sleep','dogs chase cats in the park','stock prices rise as markets rally','markets fall and stock prices drop','the park has dogs and ducks'];
P.ctl(box,[{k:'w',l:'Weighting',opt:[['tfidf','TF-IDF'],['count','Raw counts']]}],(v,[a,b],info)=>{
 const M=tfidf(docs),X=docs.map(d=>v.w==='tfidf'?M.vec(d):M.vocab.map(w=>words(d).filter(x=>x===w).length)),S=X.map(x=>X.map(y=>cos(x,y))),lab=docs.map((_,i)=>'doc '+(i+1));
 P.plot(a,[{type:'heatmap',z:X,x:M.vocab,y:lab,colorscale:CS,showscale:false,xgap:1,ygap:1}],{yaxis:{autorange:'reversed'},xaxis:{tickangle:-50},margin:{l:50,r:6,t:10,b:80}});
 P.plot(b,[{type:'heatmap',z:S,x:lab,y:lab,colorscale:CS,zmin:0,zmax:1,showscale:false,text:S.map(r=>r.map(x=>x.toFixed(2))),texttemplate:'%{text}',textfont:{color:'#fff'},xgap:2,ygap:2}],{yaxis:{autorange:'reversed'},margin:{l:50,r:6,t:10,b:80}});
 info.innerHTML=docs.map((d,i)=>`<p><b style="display:inline;font-size:14px">doc ${i+1}</b> ${d}</p>`).join('');
},{n:2,h:340})}},

{id:'rag',m:'ai',t:'Retrieval-augmented generation (RAG)',
why:R`A language model only knows what was in its training data, and it may confidently invent the rest. RAG fixes this by looking things up first: split your documents into chunks, embed them, and store the vectors. For each question, embed it, retrieve the most similar chunks, and paste them into the prompt with an instruction to answer from them and cite them. The model now answers from your current, private documents.`,
ex:R`<p>An HR chatbot answers "How many leave days do I get?" by retrieving the leave-policy paragraph from the handbook and quoting it, instead of guessing from the internet.</p>`,
steps:[R`Chunk documents (e.g. 300–800 tokens, with some overlap so sentences are not cut in half).`,R`Embed each chunk with an embedding model; store the vectors in a vector index (FAISS, pgvector, a vector database).`,R`Embed the question the same way.`,R`Retrieve the top-k chunks by cosine similarity (often combined with keyword search, then re-ranked).`,R`Build the prompt: instructions + retrieved chunks + question. The model answers and cites chunk IDs.`,R`Evaluate retrieval (did the right chunk come back?) separately from generation (was the answer faithful to it?).`],
code:R`from sentence_transformers import SentenceTransformer
import numpy as np
emb = SentenceTransformer("all-MiniLM-L6-v2")
D = emb.encode(chunks, normalize_embeddings=True)
q = emb.encode([question], normalize_embeddings=True)
top = np.argsort(-(D @ q.T).ravel())[:3]`,
note:'A sample handbook of eight chunks. Retrieval here uses TF-IDF vectors for transparency; real systems use neural embeddings, which also match synonyms.',
viz(box,P){const KB=['Leave policy: full-time staff get 24 paid leave days per year, plus 10 public holidays.','Sick leave: up to 12 days per year with a doctor note for absences over two days.','Refunds: customers can request a refund within 30 days of purchase with the receipt.','Expense claims: submit travel receipts in the portal within 15 days; manager approval needed.','Work from home: staff may work remotely two days per week with team agreement.','Laptop policy: company laptops must be returned on the last working day.','Parental leave: 26 weeks paid maternity leave and 2 weeks paternity leave.','Payroll: salaries are credited on the last working day of each month.'],M=tfidf(KB),V=KB.map(k=>M.vec(k));
P.ctl(box,[{k:'q',l:'Ask a question',text:'How many leave days do I get each year?'},{k:'k',l:'Chunks to retrieve (top-k)',min:1,max:4,v:2}],(v,el,info)=>{
 const qv=M.vec(v.q),s=V.map(x=>cos(qv,x)),ord=s.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]),top=ord.slice(0,v.k).map(x=>x[1]);
 P.plot(el,[P.B(KB.map((_,i)=>'chunk '+(i+1)),s,'',s.map((_,i)=>top.includes(i)?C.rose:C.dusk))],{showlegend:false,yaxis:{title:'similarity to question',range:[0,1]}});
 info.innerHTML=`<p><b style="display:inline;font-size:14px">Prompt sent to the model</b></p><pre style="white-space:pre-wrap;background:#120a16;border-radius:10px;padding:12px;margin:0;font-size:13.5px">Answer using only the context. Cite chunk numbers.\n\n${top.map(i=>`[chunk ${i+1}] ${P.esc(KB[i])}`).join('\n')}\n\nQuestion: ${P.esc(v.q)}</pre>`;
},{h:280})}},

{id:'reinforcement-learning',m:'ai',t:'Reinforcement learning and Q-learning',
why:R`In reinforcement learning an <b>agent</b> acts in an <b>environment</b>, receives <b>rewards</b>, and learns a <b>policy</b> that maximises total future reward. No one gives it the right answers; it learns from trial, error and delayed consequences. <b>Q-learning</b> learns a value \(Q(s,a)\) for each state and action: the reward it expects if it takes action a in state s and plays well afterwards.`,
ex:R`<p>A robot vacuum learns which routes clean the flat fastest without falling down the stairs. AlphaGo, game-playing agents, and the RLHF step in training chatbots all use reinforcement learning.</p>`,
steps:[R`The agent is in state s, takes action a, gets reward r and lands in state s'.`,R`Target = \(r+\gamma\max_{a'}Q(s',a')\): reward now plus discounted value of the best next move.`,R`Example: \(Q(s,\text{right})=0\), \(r=-1\), \(\gamma=0.9\), \(\max Q(s')=10\). Target \(=-1+9=8\).`,R`With learning rate \(\alpha=0.5\): \(Q\leftarrow0+0.5\times(8-0)=4\).`,R`Explore with ε-greedy: take a random action with probability ε, otherwise the best known one.`,R`Over many episodes, values flow backward from the goal, and following the highest Q gives the best path.`],
f:[R`Q(s,a)\leftarrow Q(s,a)+\alpha\Big[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\Big]`],
code:R`import numpy as np
Q = np.zeros((n_states, n_actions))
a = env.action_space.sample() if np.random.rand() < eps else Q[s].argmax()
s2, r, done, *_ = env.step(a)
Q[s, a] += alpha * (r + gamma * Q[s2].max() * (not done) - Q[s, a])`,
note:'A 7 × 7 grid. Start at the bottom left; the goal (+10) is top right; dark cells are pits (−10); each step costs 0.1. Colours show the best Q-value in each cell, arrows the learned policy.',
viz(box,P){const N=7,goal=[6,6],pits=new Set(['2,2','3,2','4,4','4,5','1,5','5,1']),dirs=[[0,1],[1,0],[0,-1],[-1,0]],arr=['↑','→','↓','←'];let Q,eps=0,hist=[];
const reset=()=>{Q=P.range(N*N).map(()=>[0,0,0,0]);eps=0;hist=[]};const id=(x,y)=>y*N+x;let g=P.rng(1);
const episode=(e,gm)=>{let x=0,y=0,steps=0,ok=0;while(steps<120){const s=id(x,y),a=g()<e?Math.floor(g()*4):Q[s].indexOf(Math.max(...Q[s]));const nx=Math.min(N-1,Math.max(0,x+dirs[a][0])),ny=Math.min(N-1,Math.max(0,y+dirs[a][1]));let r=-.1,done=false;if(nx===goal[0]&&ny===goal[1]){r=10;done=true;ok=1}else if(pits.has(nx+','+ny)){r=-10;done=true}const s2=id(nx,ny);Q[s][a]+=.5*(r+(done?0:gm*Math.max(...Q[s2]))-Q[s][a]);x=nx;y=ny;steps++;if(done)break}return ok};
P.ctl(box,[{k:'e',l:'Exploration ε',min:0,max:.6,step:.05,v:.2},{k:'g',l:'Discount γ',min:.5,max:.99,step:.01,v:.9},{btn:'Train 200 episodes',k:'go',pri:1},{btn:'Reset',k:'reset'}],(v,el,info,ev)=>{
 if(ev==='init'||ev==='reset'){P.stop();reset()}
 const draw=()=>{const z=P.range(N).map(y=>P.range(N).map(x=>pits.has(x+','+y)?null:Math.max(...Q[id(x,y)]))),ann=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const s=id(x,y),k=pits.has(x+','+y);ann.push({x,y,text:x===goal[0]&&y===goal[1]?'★':k?'✕':Q[s].some(q=>q)?arr[Q[s].indexOf(Math.max(...Q[s]))]:'',showarrow:false,font:{size:20,color:'#fff'}})}
  P.plot(el,[{type:'heatmap',z,colorscale:CS,showscale:false,xgap:3,ygap:3,zmin:-2,zmax:10}],{xaxis:{visible:false},yaxis:{visible:false,scaleanchor:'x'},annotations:ann,margin:{l:4,r:4,t:4,b:4}});
  const last=hist.slice(-50);info.innerHTML=P.kv([['episodes',hist.length],['reached goal (last 50)',last.length?P.f(100*P.mean(last),0)+'%':'—',1]])};
 if(ev==='go'){P.stop();let k=0;P.every(()=>{for(let i=0;i<10;i++)hist.push(episode(v.e,v.g));draw();if(++k>=20)P.stop()},60)}else draw();
},{h:420})}},

{id:'multi-armed-bandits',m:'ai',t:'Explore or exploit: multi-armed bandits',
why:R`You face several options with unknown payoffs. Exploit the best one so far, or explore others that might be better? A <b>multi-armed bandit</b> formalises this. <b>ε-greedy</b> explores at random a fraction ε of the time. <b>UCB</b> favours options whose estimates are still uncertain. <b>Thompson sampling</b> picks each option with the probability that it is the best. Used for ad selection, recommendations and adaptive A/B tests.`,
ex:R`<p>Choosing a lunch place in a new city. Always going back to the first decent place (pure exploitation) means you may never find the great one round the corner. Trying a new place every day (pure exploration) means many bad lunches.</p>`,
steps:[R`Five ad designs, each with an unknown click rate.`,R`Keep an estimate for each: clicks ÷ times shown.`,R`ε = 0.1: 90% of the time show the design with the best estimate; 10% of the time show a random one.`,R`Early estimates are noisy: design A at 3/10 = 0.30 vs design B at 1/2 = 0.50. Greedy would wrongly lock onto B; exploration keeps checking.`,R`Regret = reward lost compared with always showing the truly best design. Good strategies make regret grow slowly.`],
f:[R`\text{UCB: }a_t=\arg\max_a\Big[\hat\mu_a+\sqrt{\frac{2\ln t}{n_a}}\Big]`],
code:R`import numpy as np
counts, values = np.zeros(5), np.zeros(5)
a = np.random.randint(5) if np.random.rand() < eps else values.argmax()
r = pull(a); counts[a] += 1
values[a] += (r - values[a]) / counts[a]`,
viz(box,P){const pr=[.04,.06,.05,.09,.03];let seed=1;P.ctl(box,[{k:'e',l:'Exploration ε',min:0,max:1,step:.02,v:.1},{btn:'Run again',k:'re'}],(v,[a,b],info,ev)=>{
 if(ev==='re')seed++;const T0=3000,run=strat=>{const r=P.rng(seed),n=Array(5).fill(0),s=Array(5).fill(0),cum=[];let tot=0;for(let t=1;t<=T0;t++){let k;if(strat==='eps')k=r()<v.e||t<=5?Math.floor(r()*5):s.map((x,i)=>n[i]?x/n[i]:0).reduce((bi,x,i,ar)=>x>ar[bi]?i:bi,0);else if(strat==='ucb')k=t<=5?t-1:s.map((x,i)=>x/n[i]+Math.sqrt(2*Math.log(t)/n[i])).reduce((bi,x,i,ar)=>x>ar[bi]?i:bi,0);else k=Math.floor(r()*5);const rw=r()<pr[k]?1:0;n[k]++;s[k]+=rw;tot+=rw;cum.push(.09*t-tot)}return{cum,n}};
 const E=run('eps'),U=run('ucb'),Rn=run('rand'),t=P.range(T0).map(i=>i+1);
 P.plot(a,[P.L(t,Rn.cum,'random',C.dusk),P.L(t,E.cum,'ε-greedy',C.rose),P.L(t,U.cum,'UCB',C.teal)],{xaxis:{title:'impressions'},yaxis:{title:'regret (clicks lost)'}});
 P.plot(b,[P.B(['A 4%','B 6%','C 5%','D 9%','E 3%'],E.n,'ε-greedy',C.rose),P.B(['A 4%','B 6%','C 5%','D 9%','E 3%'],U.n,'UCB',C.teal)],{barmode:'group',yaxis:{title:'times shown'}});
 info.innerHTML=P.kv([['ε-greedy regret',P.f(E.cum[T0-1],0),1],['UCB regret',P.f(U.cum[T0-1],0)],['random regret',P.f(Rn.cum[T0-1],0)]]);
},{n:2,h:320})}},

{id:'diffusion-models',m:'ai',t:'Diffusion models',
why:R`Diffusion models create images (and audio and video) by learning to remove noise. Training: take real data, add a random amount of Gaussian noise, and teach a network to predict that noise. Generation: start from pure noise and denoise it step by step until a clean sample appears. Stable Diffusion, DALL·E 3 and Imagen work this way, guided by a text prompt at every step.`,
ex:R`<p>A sculptor who sees the statue inside a block of marble and removes a little stone at a time. Each denoising step removes a little noise, guided by what the model has learned real images look like.</p>`,
steps:[R`Forward (noising): \(x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\varepsilon\), with \(\bar\alpha_t\) falling from 1 to 0.`,R`Example: \(x_0=(1,2)\), \(\bar\alpha_t=0.64\), \(\varepsilon=(0.5,-1)\): \(x_t=0.8(1,2)+0.6(0.5,-1)=(1.1,\,1.0)\).`,R`Train a network \(\varepsilon_\theta(x_t,t)\) to predict \(\varepsilon\) from \(x_t\): a simple mean-squared-error loss.`,R`Generate: start at \(x_T\sim\mathcal N(0,I)\); at each step estimate the noise, step toward the clean sample, add a little fresh noise (or none, in DDIM).`,R`Text conditioning: the network also sees an embedding of the prompt, and classifier-free guidance strengthens its pull.`],
f:[R`x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\varepsilon\qquad \mathcal L=\mathbb E\big\|\varepsilon-\varepsilon_\theta(x_t,t)\big\|^2`],
code:R`from diffusers import StableDiffusionPipeline
pipe = StableDiffusionPipeline.from_pretrained("stabilityai/stable-diffusion-2-1")
image = pipe("a watercolour of a fox in snow", num_inference_steps=30).images[0]`,
note:'Teal: 200 training points shaped like a spiral. The slider noises them. Generate runs the reverse process from pure noise using an exact denoiser computed from the training points, standing in for the trained network (so it reproduces training points; real models generalise).',
viz(box,P){const r=P.rng(2),X0=P.range(200).map(i=>{const t=1.5+3.5*i/200;return[.35*t*Math.cos(2*t)+.04*P.randn(r),.35*t*Math.sin(2*t)+.04*P.randn(r)]}),ab=t=>Math.cos(Math.PI/2*Math.min(t,.995))**2,E=X0.map(()=>[P.randn(r),P.randn(r)]);let gen=null;
const denoise=(x,a)=>{const w=X0.map(p=>-((x[0]-Math.sqrt(a)*p[0])**2+(x[1]-Math.sqrt(a)*p[1])**2)/(2*(1-a))),m=Math.max(...w),e=w.map(q=>Math.exp(q-m)),s=P.sum(e);return[P.sum(X0.map((p,i)=>e[i]*p[0]))/s,P.sum(X0.map((p,i)=>e[i]*p[1]))/s]};
P.ctl(box,[{k:'t',l:'Noise level t (0 = clean, 1 = pure noise)',min:0,max:1,step:.02,v:.3},{btn:'Generate 150 samples',k:'gen',pri:1}],(v,el,info,ev)=>{
 const a=ab(v.t),Xt=X0.map((p,i)=>[Math.sqrt(a)*p[0]+Math.sqrt(1-a)*E[i][0],Math.sqrt(a)*p[1]+Math.sqrt(1-a)*E[i][1]]),tr=[P.S(Xt.map(p=>p[0]),Xt.map(p=>p[1]),'noised data',C.teal,{marker:{size:5,opacity:.7}})];
 const lay={xaxis:{range:[-3,3],scaleanchor:'y'},yaxis:{range:[-3,3]}};
 if(ev==='gen'){P.stop();const g=P.rng(Date.now()%1e6);let pts=P.range(150).map(()=>[P.randn(g),P.randn(g)]);const S=40;let k=S;P.every(()=>{const t1=k/S,t0=(k-1)/S,a1=ab(t1),a0=ab(t0);pts=pts.map(x=>{const x0=denoise(x,a1),eps=[(x[0]-Math.sqrt(a1)*x0[0])/Math.sqrt(1-a1),(x[1]-Math.sqrt(a1)*x0[1])/Math.sqrt(1-a1)];return[Math.sqrt(a0)*x0[0]+Math.sqrt(1-a0)*eps[0],Math.sqrt(a0)*x0[1]+Math.sqrt(1-a0)*eps[1]]});k--;gen=pts;P.plot(el,[P.S(X0.map(p=>p[0]),X0.map(p=>p[1]),'training data','rgba(111,214,196,.25)',{marker:{size:4}}),P.S(pts.map(p=>p[0]),pts.map(p=>p[1]),'generated',C.rose,{marker:{size:6}})],lay);info.innerHTML=P.kv([['denoising step',(S-k)+' / '+S,1]]);if(k<=0)P.stop()},80);return}
 P.plot(el,tr,{...lay,showlegend:false});
 info.innerHTML=P.kv([['ᾱ (signal kept)',P.f(a,3),1],['signal share √ᾱ',P.f(Math.sqrt(a),3)],['noise share √(1−ᾱ)',P.f(Math.sqrt(1-a),3)]]);
},{h:420})}},

{id:'search-astar',m:'ai',t:'Search: BFS, Dijkstra and A*',
why:R`Many AI problems are "find a path": route planning, puzzle solving, robot motion, game moves. <b>Breadth-first search</b> and <b>Dijkstra</b> expand outward by cost so far and always find the shortest path, but explore a lot. <b>A*</b> adds a heuristic \(h\), an estimate of the remaining distance, and expands nodes with the lowest \(f=g+h\). If \(h\) never overestimates, A* is still guaranteed optimal and explores far less. Greedy best-first uses \(h\) alone: fast, but can return a longer path.`,
ex:R`<p>Map apps use A*-style search (with heavy pre-processing) to route you across a city in milliseconds. Game characters use A* to walk around walls toward you.</p>`,
steps:[R`Grid with walls; moves up, down, left, right cost 1.`,R`Heuristic: Manhattan distance \(h=|x-x_g|+|y-y_g|\). It never overestimates on a 4-way grid, so it is admissible.`,R`Node at (2, 3), goal at (5, 7): \(h=3+4=7\). If it took \(g=5\) steps to get here, \(f=12\).`,R`Keep a priority queue ordered by \(f\). Pop the lowest, expand its neighbours, update their \(g\) if a shorter route is found.`,R`Stop when the goal is popped; follow parent links back to get the path.`],
f:[R`f(n)=g(n)+h(n)\qquad h(n)\le h^*(n)\ \Rightarrow\ \text{A* is optimal}`],
code:R`import heapq
def astar(start, goal, neighbours, h):
    pq, g, parent = [(h(start), start)], {start: 0}, {start: None}
    while pq:
        _, n = heapq.heappop(pq)
        if n == goal: break
        for m in neighbours(n):
            if g[n] + 1 < g.get(m, float("inf")):
                g[m], parent[m] = g[n] + 1, n
                heapq.heappush(pq, (g[m] + h(m), m))`,
viz(box,P){const W=22,H=14,r=P.rng(9),wall=P.range(H).map(y=>P.range(W).map(x=>(x===7&&y>2)||(x===14&&y<11)||(y===6&&x>8&&x<12)||r()<.12?1:0)),S=[1,1],G=[20,12];wall[S[1]][S[0]]=0;wall[G[1]][G[0]]=0;
const search=alg=>{const key=(x,y)=>y*W+x,g={},par={},order=[],h=(x,y)=>Math.abs(x-G[0])+Math.abs(y-G[1]);let pq=[[alg==='dij'?0:h(...S),...S]];g[key(...S)]=0;const seen=new Set();
 while(pq.length){pq.sort((a,b)=>a[0]-b[0]);const [,x,y]=pq.shift(),k=key(x,y);if(seen.has(k))continue;seen.add(k);order.push([x,y]);if(x===G[0]&&y===G[1])break;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H||wall[ny][nx])continue;const nk=key(nx,ny),ng=g[k]+1;if(ng<(g[nk]??1e9)){g[nk]=ng;par[nk]=k;pq.push([alg==='dij'?ng:alg==='greedy'?h(nx,ny):ng+h(nx,ny),nx,ny])}}}
 const path=[];let c=key(...G);if(par[c]!==undefined||c===key(...S)){while(c!==undefined){path.push([c%W,Math.floor(c/W)]);c=par[c]}}return{order,path:path.reverse()}};
P.ctl(box,[{k:'alg',l:'Algorithm',opt:[['astar','A* (g + h)'],['dij','Dijkstra / BFS (g only)'],['greedy','Greedy best-first (h only)']]},{btn:'Animate search',k:'go',pri:1}],(v,el,info,ev)=>{
 const {order,path}=search(v.alg),draw=n=>{const z=wall.map(row=>row.map(w=>w?-1:null));order.slice(0,n).forEach(([x,y],i)=>z[y][x]=i/order.length);const done=n>=order.length;
  P.plot(el,[{type:'heatmap',z,colorscale:[[0,'#3d2a47'],[.001,'#4a2f5c'],[1,'#8f7aa8']],zmin:-1,zmax:1,showscale:false,xgap:2,ygap:2,hoverinfo:'skip'},P.L(done?path.map(p=>p[0]):[],done?path.map(p=>p[1]):[],'',C.rose,{line:{width:5}}),P.S([S[0],G[0]],[S[1],G[1]],'',[C.teal,C.sun],{marker:{size:16,symbol:['circle','star']}})],{showlegend:false,xaxis:{visible:false,range:[-.5,W-.5]},yaxis:{visible:false,scaleanchor:'x',range:[-.5,H-.5]},margin:{l:4,r:4,t:4,b:4}});
  info.innerHTML=P.kv([['cells explored',Math.min(n,order.length),1],['path length',done?path.length-1:'…']])};
 if(ev==='go'){P.stop();let n=0;P.every(()=>{n+=4;draw(n);if(n>=order.length)P.stop()},30)}else draw(order.length);
},{h:380})}},

{id:'explainability',m:'ai',t:'Explainability and fairness (SHAP)',
why:R`Once a model makes decisions about people, you must be able to say why. <b>Global</b> explanations show which features matter overall (permutation importance). <b>Local</b> explanations show why this one prediction came out as it did. <b>SHAP</b> values, from game theory, split a prediction fairly among the features so that they add up exactly to (prediction − average prediction). Fairness checks compare error rates and outcomes across groups.`,
ex:R`<p>A bank's model gives an applicant a credit score of 612, below the average 650. SHAP shows: low income −22, high debt ratio −30, few years employed −6, no late payments +20. The applicant gets a clear, actionable reason, which many regulators require.</p>`,
steps:[R`Start from the base value: the average prediction over the training data (650 here).`,R`For a linear model with independent features, feature i contributes exactly \(\phi_i=w_i(x_i-\bar x_i)\).`,R`Income weight 1.5 per ₹k, average 50, applicant 35: \(\phi=1.5\times(35-50)=-22.5\).`,R`Sum of all contributions + base = the prediction. Always, by construction.`,R`For tree ensembles and neural nets, TreeSHAP and KernelSHAP estimate the same quantities.`,R`Fairness: compare approval rates, false-negative rates and calibration across groups such as gender or region; a gap is a signal to investigate the data and features, not something to explain away.`],
f:[R`f(x)=\phi_0+\sum_{i=1}^M\phi_i\qquad \phi_i=\sum_{S\subseteq F\setminus\{i\}}\frac{|S|!\,(M-|S|-1)!}{M!}\Big[f(S\cup\{i\})-f(S)\Big]`],
code:R`import shap
explainer = shap.Explainer(model, X_train)
sv = explainer(X_test)
shap.plots.waterfall(sv[0]); shap.plots.beeswarm(sv)`,
note:'A made-up linear credit-score model. Set the applicant’s details and the waterfall shows how each feature moves the score away from the average of 650.',
viz(box,P){const F=[['inc','Income (₹k / month)',1.5,50,10,150,35],['debt','Debt-to-income %',-2,30,0,80,45],['yrs','Years employed',6,5,0,30,4],['late','Late payments',-20,1,0,8,0]];
P.ctl(box,F.map(([k,l,,,mn,mx,v])=>({k,l,min:mn,max:mx,v})),(v,el,info)=>{
 const phi=F.map(([k,,w,m])=>w*(v[k]-m)),pred=650+P.sum(phi);
 P.plot(el,[{type:'waterfall',orientation:'h',y:['average',...F.map(f=>f[1]),'this applicant'],x:[650,...phi,0],measure:['absolute',...F.map(()=>'relative'),'total'],text:['650',...phi.map(p=>(p>=0?'+':'')+p.toFixed(1)),pred.toFixed(1)],textposition:'outside',increasing:{marker:{color:C.teal}},decreasing:{marker:{color:C.rose}},totals:{marker:{color:C.dusk}},connector:{line:{color:'rgba(255,255,255,.25)'}}}],{showlegend:false,yaxis:{autorange:'reversed'},xaxis:{range:[Math.min(500,pred-40),Math.max(800,pred+40)],title:'credit score'},margin:{l:150,r:20,t:10,b:40}});
 info.innerHTML=P.kv([['predicted score',P.f(pred,1),1],['biggest push down',F[phi.indexOf(Math.min(...phi))][1]],['biggest push up',Math.max(...phi)>0?F[phi.indexOf(Math.max(...phi))][1]:'none']]);
},{h:360})}}
);
}
