W('tokenization',R`
A language model does not read letters or words but tokens: frequent pieces of text. Which pieces? A simple counting game decides, called byte-pair encoding (BPE): again and again, glue together the two neighbours that occur most often.
Our tiny corpus: low (5 times), lower (2), newest (6), widest (3).
# Why not simply words, or letters?
<b>Words:</b> there are millions of them, and for a new one ("ungoogleable") there would be no entry. <b>Letters:</b> only a few, but texts get very long and one letter means nothing. BPE lies in between: common words stay whole, rare ones are split up.
# Start: only letters
Split every word into single letters. Each tile below is one piece (one token). The number says how many times the word occurs in our text.
> [[l|o|w]] occurs 5 times
> [[l|o|w|e|r]] occurs 2 times
> [[n|e|w|e|s|t]] occurs 6 times
> [[w|i|d|e|s|t]] occurs 3 times
The starting vocabulary is every different letter you see: l, o, w, e, r, n, s, t, i, d. That is 10.
# Count neighbours
Look at two tiles standing side by side. How often does that pair appear in the whole text? Take [[e|s]]: it is inside "newest", which occurs 6 times, and inside "widest", which occurs 3 times. So the pair appears 6 + 3 = 9 times. Do the same for the other pairs:
> [[e|s]] 6 (newest) + 3 (widest) = <b>9</b>
> [[s|t]] 6 (newest) + 3 (widest) = <b>9</b>
> [[w|e]] 2 (lower) + 6 (newest) = 8
> [[l|o]] 5 (low) + 2 (lower) = 7
> [[o|w]] 5 (low) + 2 (lower) = 7
> [[n|e]] 6 (newest) = 6
# Glue the most frequent pair
The highest count is 9. Two pairs share it, so take the first one: e and s. Glue them into one new tile, "es", and add it to the vocabulary. Glued tiles are shown in green.
> [[n|e|w|es|t]] was [[n|e|w|e|s|t]]
> [[w|i|d|es|t]] was [[w|i|d|e|s|t]]
# Count again, glue again
Now repeat with the new tiles: count all pairs, glue the winner.
> Merge 2: [[es|t]] occurs 9 times → [[est]]
> Merge 3: [[l|o]] occurs 7 times → [[lo]]
> Merge 4: [[lo|w]] occurs 7 times → [[low]]
Without knowing any grammar, it has discovered the ending "est" and the word "low".
# When does it stop?
When the vocabulary has the size you want. Each merge adds exactly one token:
$$ \text{vocabulary}=\text{starting characters}+\text{number of merges}
> Here: 10 letters (l, o, w, e, r, n, s, t, i, d) + 4 merges = 14. Real models: 50,000 to 200,000.
# Split up new text
Break it into letters, then apply the learned merges <b>in the same order</b>.
The word "lowest" never occurred in our text. Watch it get split anyway:
> [[l|o|w|e|s|t]] start with letters
> [[l|o|w|es|t]] merge 1 (e + s)
> [[l|o|w|est]] merge 2 (es + t)
> [[lo|w|est]] merge 3 (l + o)
> [[low|est]] merge 4 (lo + w)
Two familiar pieces, "low" and "est", so the model can guess what the new word means.
# What does it mean in practice?
For English: 1 token is about 4 characters, or ¾ of a word. Other languages often need more, because they were rarer in the training text.
$$ \text{tokens}\approx\frac{\text{words}}{0.75}
> 1,500 words ≈ 2,000 tokens. You pay per token, and the context window is measured in tokens as well.
It also explains funny mistakes: the model sees "strawberry" as two or three pieces, not as letters. So counting the r's is surprisingly hard for it.
`);
W('llm-generation',R`
A language model does just one thing: it gives a probability for every possible next token. Then one is drawn, appended, and it starts again. With temperature, top-k and top-p you decide how daring the draw is.
Three candidates after "The sky is": blue (score 2), grey (1), green (0).
# From scores to probabilities
The scores are called <b>logits</b>. Softmax makes them positive and lets them add up to 1:
$$ p_k=\frac{e^{z_k}}{\sum_je^{z_j}}
> $e^2=7.39$, $e^1=2.72$, $e^0=1$, total 11.11. blue 0.665, grey 0.245, green 0.090.
# Temperature: how daring?
Divide all the scores by T first:
$$ p_k=\frac{e^{z_k/T}}{\sum_je^{z_j/T}}
T below 1 makes the differences larger, so the favourite wins almost always. T above 1 makes them smaller, so outsiders get a chance.
> T = 0.5: scores 4, 2, 0 → <b>0.867</b>, 0.117, 0.016. Safe.
> T = 2: scores 1, 0.5, 0 → <b>0.506</b>, 0.307, 0.186. Daring.
As T goes to 0, the favourite is always taken ("greedy"). (T = 0 itself would be a division by zero, so programs treat it as a special case.) Use low values for facts and code, higher ones for ideas and stories.
# Top-k: only the best k
Among 50,000 tokens there are many nonsensical ones. Each is unlikely, but together they are drawn now and then. So keep only the k best and rescale, so that they add up to 1 again.
> k = 2: blue $\frac{0.665}{0.910}=0.731$, grey 0.269.
# Top-p: as many as needed
A fixed k is rigid. After "The capital of France is" one word makes sense; after "I like" hundreds do. So collect the most likely ones until together they reach at least p:
> p = 0.9: blue 0.665, not enough. Add grey: 0.910, enough. Green is out.
If the model is sure, few remain; if it is unsure, many. This is also called nucleus sampling.
# How likely is a whole sentence?
Multiply the probabilities of all the steps, each one given everything before it:
$$ P(x_1\dots x_n)=\prod_{t=1}^np(x_t\mid x_{<t})
($x_{<t}$ means: all tokens before position t.)
> Four tokens with 0.5, 0.25, 0.5, 0.125: product 0.0078.
# Perplexity: how confused is the model?
Longer sentences automatically get a smaller probability. To be fair, calculate the <i>average</i> surprise per token (average of $-\ln p$), and then undo the log:
$$ \text{perplexity}=\exp\Big(-\frac1n\sum_t\ln p(x_t\mid x_{<t})\Big)
> With log base 2 it's easy: surprises of 1, 2, 1 and 3 bits, average 1.75. $2^{1.75}=3.36$.
It means: the model was as unsure as if it had to choose between about 3.4 equally good words each time. 1 would be perfect. Lower is better. It measures how well it predicts text, not whether what it says is true.
`);
W('fine-tuning-rlhf',R`
A freshly trained language model can only continue text. Ask it a question, and it may reply with five more questions. It becomes a helpful assistant in two steps: copy good examples, then learn from human preferences.
# Step 1: show good examples (SFT)
People write questions with ideal answers. The model is trained as usual: predict the next token, with loss $-\ln p$ of the correct one. But only tokens of the <b>answer</b> count, since it should learn to answer, not to ask.
$$ L=-\frac1n\sum_{t\,\in\,\text{answer}}\ln p(x_t\mid x_{<t})
> Three answer tokens with p = 0.5, 0.8, 0.9: $\frac{0.693+0.223+0.105}3=0.34$.
# Step 2: collect preferences
Writing the perfect answer is hard. Saying which of two answers is better is easy. So let people compare: $y_w$ is the winner, $y_l$ the loser.
# Turn preferences into a score
A second network, the <b>reward model</b> r, gives each answer a score. From the difference of two scores you get the probability that the first is preferred, just like chess ratings:
$$ P(y_w\text{ better than }y_l)=\sigma\big(r(y_w)-r(y_l)\big)
Train it so that this is large for the real choices, with loss $-\ln\sigma(\dots)$.
> Scores 2.0 and 0.5: $\sigma(1.5)=0.82$, loss 0.20. If the scores were the wrong way round: $\sigma(-1.5)=0.18$, loss 1.70.
# Improve the model with it (RLHF)
The model writes answers, the reward model marks them, and the model changes to get better marks. But there is a danger: it finds tricks. If long, flattering answers get good marks, it will write only those. So we attach a leash:
$$ \text{maximise}\quad E\big[r(x,y)\big]-\beta\,D_{KL}(\pi_\theta\,\|\,\pi_{ref})
$\pi_\theta$ is the current model, $\pi_{ref}$ the one from step 1. The KL divergence measures how far they have drifted apart, and $\beta$ is how strict the leash is.
> Reward 3, KL = 5, $\beta=0.1$: $3-0.5=2.5$. A trick with reward 4 but KL = 30: $4-3=1$. Not worth it.
# DPO: a short cut
Do we need the reward model at all? One can show that, with the best model for the goal above, the reward equals $\beta\ln\frac{\pi_\theta(y)}{\pi_{ref}(y)}$ (plus a part that is the same for both answers and cancels). Put that into the preference formula, and the reward model is gone:
$$ L=-\ln\sigma\Big(\beta\Big[\ln\frac{\pi_\theta(y_w)}{\pi_{ref}(y_w)}-\ln\frac{\pi_\theta(y_l)}{\pi_{ref}(y_l)}\Big]\Big)
In words: make the winner more likely than before, and the loser less likely.
> Winner's log-probability up by 1, loser's down by 2, $\beta=0.5$: $\sigma(0.5\times3)=0.82$, loss 0.20.
# LoRA: train cheaply
A weight matrix W with 4096 × 4096 entries has 16.8 million numbers. Leave it alone and learn only a <i>change</i>, made of two thin matrices:
$$ W_{\text{new}}=W+BA\qquad B:d\times r,\quad A:r\times k
A tall thin matrix times a flat wide one gives a big one again, but with far fewer free numbers: $r(d+k)$ instead of $d\cdot k$. This works because the change needed is usually simple.
> r = 8: $8\times(4096+4096)=65{,}536$ instead of 16.8 million. That is 0.4%.
B starts at 0, so BA = 0, and at first the model is unchanged.
`);
W('tf-idf',R`
Which words tell you what a text is about? Those that occur often <b>here</b>, but rarely <b>elsewhere</b>. "The" is frequent everywhere, so it says nothing. TF-IDF multiplies these two ideas.
Three texts. d₁: "the cat sat". d₂: "the dog sat". d₃: "the cat ran home".
# TF: how often in this text?
$$ \text{tf}(t,d)=\frac{\text{how often }t\text{ occurs in }d}{\text{number of words in }d}
We divide by the length so that long texts have no advantage.
> "cat" in d₁: $\frac13=0.333$. "cat" in d₃: $\frac14=0.25$. "the" in d₁: also 0.333, though it says nothing.
# IDF: how rare is it overall?
Count in how many texts the word occurs, df(t). With N texts in total, $\frac N{\text{df}}$ is large for rare words and 1 for words that are everywhere. Take the log of it:
$$ \text{idf}(t)=\ln\frac N{\text{df}(t)}
Why the log? First, $\ln1=0$: a word found everywhere gets exactly 0. Second, it tames the range: a word in 1 of a million texts should be more important than one in 1 of a thousand, but not a thousand times.
> the: $\ln\frac33=0$. cat: $\ln\frac32=0.405$. sat: 0.405. dog, ran, home: $\ln\frac31=1.099$.
# Multiply
$$ \text{tfidf}(t,d)=\text{tf}(t,d)\times\text{idf}(t)
> d₁: the 0, cat $0.333\times0.405=0.135$, sat 0.135.
> d₃: the 0, cat $0.25\times0.405=0.101$, ran 0.275, home 0.275.
Both parts must be large. "The" disappears by itself, without anyone writing a list of boring words.
# Text becomes a vector
One place for every word in the vocabulary, with its score there and 0 if it doesn't occur. Now texts are arrows, and we can calculate angles.
# Search: which text fits "cat" best?
The question is a vector as well: 1 at "cat", 0 elsewhere. Compare with the cosine, so that length plays no role:
$$ \cos(q,d)=\frac{q\cdot d}{\|q\|\,\|d\|}
> d₁: $\frac{0.135}{\sqrt{0.135^2+0.135^2}}=\frac{0.135}{0.191}=0.71$.
> d₃: $\frac{0.101}{\sqrt{0.101^2+0.275^2+0.275^2}}=\frac{0.101}{0.402}=0.25$.
> d₂: 0, no cat. The order is d₁, d₃, d₂.
That makes sense: "cat" makes up a larger part of what d₁ is about.
# In practice
Libraries use slightly changed formulas. scikit-learn, for example, uses $\ln\frac{1+N}{1+\text{df}}+1$, to avoid a division by 0 and so that frequent words don't vanish completely. So its numbers differ from the ones here.
<b>BM25</b>, the standard in search engines, improves two things: the tenth "cat" counts hardly more than the ninth, and long texts are treated more fairly.
Weak spot: it compares only letters. A search for "kitten" doesn't find "cat". For that you need embeddings.
`);
W('rag',R`
A language model knows nothing about your private documents, and what it doesn't know it sometimes makes up. RAG works like an open-book exam: first look up the right pages, then answer with them in front of you.
# Step 1: cut into pieces
A whole handbook doesn't fit into the question. So cut it into chunks. They overlap a little, so that no sentence gets torn apart at the edge.
Each new chunk starts (size − overlap) further on. So the number of chunks is:
$$ \Big\lceil\frac{\text{length}-\text{overlap}}{\text{size}-\text{overlap}}\Big\rceil
($\lceil\ \rceil$ means round up.)
> 10,000 tokens, size 500, overlap 100: $\frac{9900}{400}=24.75$, so 25 chunks.
Too small: context is missing. Too large: the important sentence is lost among the rest.
# Step 2: each chunk becomes a vector
An embedding model turns each chunk into a list of numbers. Similar meaning = similar direction. This is done once and stored.
# Step 3: search
The question becomes a vector too, with the same model. Then compare the angles:
$$ \text{score}_i=\frac{q\cdot c_i}{\|q\|\,\|c_i\|}
> q = (0.8, 0.6). $c_1=(0.6,0.8)$: $0.48+0.48=0.96$. $c_2=(1,0)$: 0.80. $c_3=(-0.6,0.8)$: $-0.48+0.48=0$. (All have length 1, so there's nothing to divide.)
> The best two are c₁ and c₂.
Because it's about meaning, "How do I get my money back?" also finds the chapter on "Refunds". For names and error codes, though, exact words are better. So people often combine it with keyword search (BM25): <b>hybrid search</b>.
# Step 4: look more closely
The quick search compares only ready-made vectors. A <b>reranker</b> reads question and chunk together, which is slower but much more precise. So: quickly fetch the best 50, then choose the best 5 from them carefully.
# Step 5: does it fit?
Everything must fit into the context window, including the answer:
$$ k\times\text{chunk size}+\text{instructions}+\text{answer}\ \le\ \text{context window}
> $5\times500+300+700=3500$ tokens. Fits into 4096.
More is not always better: unnecessary chunks distract the model and cost money.
# Step 6: answer
The prompt says roughly: "Answer using only the following text. If it isn't there, say so." Then the chunks, then the question.
# Is it any good? Measure the search
<b>Recall@k:</b> how many of the relevant chunks are among the first k?
> 4 are relevant, and 2 of them are among the first 3: recall@3 $=\frac24=0.5$.
<b>MRR:</b> how high up is the first hit? Take $\frac1{\text{rank}}$ for each question, then the average.
> First hits at ranks 1, 3, 2: $\frac{1+0.333+0.5}3=0.61$.
# And measure the answer
Is every statement supported by the chunks (faithfulness)? Does it answer the question? Look at the two separately: if the search didn't find the right page, the best model can't help. If the page was there and the answer is still wrong, then the prompt or the model is to blame.
`);
W('reinforcement-learning',R`
A dog learns tricks through treats. Nobody explains to it <i>how</i>; it tries things and notices what pays off. Reinforcement learning is the same, and the difficult part is that the treat often comes much later than the clever action.
# The game
In each step you are in a <b>state</b> s, choose an <b>action</b> a, get a <b>reward</b> r and land in a new state s′ (read "s prime" = the next state). The aim is to collect as much reward as possible in total, not just the next one.
# Later counts for less
Would you rather have 100 today, or in a year? So we multiply rewards by $\gamma$ ("gamma", such as 0.9) for each step we have to wait:
$$ G_t=r_{t+1}+\gamma\,r_{t+2}+\gamma^2r_{t+3}+\dots
> Rewards 0, 0, 10 with $\gamma=0.9$: $0+0+0.81\times10=8.1$.
With $\gamma=0$ you see only the next moment; near 1 you plan far ahead. It also keeps the endless sum finite: a reward of 1 for ever is worth $\frac1{1-\gamma}=10$.
# Q: how good is a move?
$Q(s,a)$ is the total you can expect if you do a in state s, and play as well as possible afterwards. If you know Q for everything, the game is solved: always take the action with the largest Q.
# The Bellman equation
Take out one $\gamma$ from the sum: $G_t=r_{t+1}+\gamma(r_{t+2}+\gamma r_{t+3}+\dots)$. In the bracket is the total from the next state on. So the value of now = reward now + a bit less than the value of next:
$$ Q(s,a)=E\big[r+\gamma\max_{a'}Q(s',a')\big]
$\max_{a'}$: from the next state on, we choose the best action a′. E: on average, if chance plays a part.
> A move gives 1 and leads to a place where the best continuation is worth 5: $1+0.9\times5=5.5$.
# Learn by trying: Q-learning
At first we know nothing, so set Q = 0 everywhere. After each move compare what you believed with what you have just experienced, and move your belief a little that way:
$$ Q(s,a)\leftarrow Q(s,a)+\alpha\big[\underbrace{r+\gamma\max_{a'}Q(s',a')}_{\text{experienced}}-\underbrace{Q(s,a)}_{\text{believed}}\big]
The bracket is the surprise, called the <b>TD error</b>. $\alpha$ is the learning rate.
> Believed 2, experienced 5.5, $\alpha=0.5$: $2+0.5\times3.5=3.75$.
# How the reward travels backwards
A corridor A → B → C → goal (+10), with $\alpha=1$, $\gamma=0.9$.
> Round 1: only the last step gets something: Q(C) = 10. Round 2: B sees C: $0.9\times10=9$. Round 3: A sees B: 8.1.
So with each round, knowledge moves one step back, until even the very first move knows where it leads.
# Try or trust?
If you always take the best known action, you never find a better one. So do something random with probability $\varepsilon$ ("epsilon-greedy"). Start with a large $\varepsilon$ and reduce it later.
> $\varepsilon=0.1$ and 4 actions: the best one is chosen with probability $0.9+\frac{0.1}4=0.925$.
# When the table gets too large
Chess has more positions than you could ever store. So a neural network estimates Q (<b>DQN</b>), with the squared surprise as the loss. Or it learns directly which action is good (<b>policy gradient</b>, PPO).
`);
W('multi-armed-bandits',R`
Several slot machines, and each one wins with a different, unknown frequency. Do you keep playing the best so far, or do you try another that might be better? Everybody who tests adverts or headlines has the same problem.
Machine A: played 10 times, average 0.6. Machine B: played twice, average 0.5.
# Keep the average up to date
You needn't store all the results. The new average is the old one plus a part of the surprise:
$$ \hat\mu_{\text{new}}=\hat\mu+\frac1n\,(r-\hat\mu)
> B wins (r = 1) on its 3rd play: $0.5+\frac13(1-0.5)=0.667$. Check: $\frac{1+0+1}3$. Correct.
# Simple idea: ε-greedy
Usually (90%) take the best so far, and sometimes (10%) a random one. It works, but not cleverly: it goes on testing machines that have long been known to be bad.
# Better idea: be curious where you know little
B's 0.5 comes from two plays. It could just as well be 0.8 really! So don't compare the averages, but <b>how good each one could plausibly be</b>: average + uncertainty bonus.
$$ \text{UCB}_a=\hat\mu_a+\sqrt{\frac{2\ln t}{n_a}}
t = total number of plays so far, $n_a$ = plays on this machine. Then choose the largest.
# Why does the bonus look like that?
$n_a$ is at the bottom: the more often it is played, the smaller the uncertainty, with a square root like the standard error. $\ln t$ is at the top: if a machine is ignored for a long time, its bonus slowly grows, until it gets another chance. But a logarithm grows so slowly that this happens less and less often.
> t = 12, $2\ln12=4.97$. A: $0.6+\sqrt{0.497}=1.305$. B: $0.5+\sqrt{2.485}=2.076$. So play <b>B</b>, though its average is lower.
> Suppose B has been played 40 times, still 0.5, and A 60 times, 0.6: bonuses $\sqrt{9.21/40}=0.48$ and $\sqrt{9.21/60}=0.39$. A: 0.99, B: 0.98. Now they are about level, and soon A stays ahead.
# Another idea: Thompson sampling
Keep a complete belief curve for each machine: which win rates are plausible? For win/lose that is the Beta distribution, starting with "anything is possible":
$$ \text{Beta}(1+\text{wins},\ 1+\text{losses})
Then draw one random value from each curve, and play the machine with the highest.
> A with 6 wins and 4 losses: Beta(7, 5), narrow around 0.58. B with 1 and 1: Beta(2, 2), wide around 0.5.
> Draw: A 0.61, B 0.74 → play B. Next time A 0.55, B 0.32 → play A.
A wide curve sometimes gives high values, so the uncertain ones are tried automatically. The more you know, the narrower it gets. Simple, and very good in practice.
# How good is a strategy? Regret
Compare with somebody who knew the best machine (rate $\mu^*$) from the beginning:
$$ R_T=T\mu^*-\sum_{t=1}^T\mu_{a_t}
> The best has 0.7, another 0.5. If you played the wrong one 30 times: regret $30\times0.2=6$ lost wins.
$\varepsilon$-greedy with a fixed $\varepsilon$ goes on losing the same amount for ever, so its regret grows in a straight line. With UCB and Thompson it grows only like $\ln T$: almost flat in the long run.
# Compared with an A/B test
An A/B test gives half of the visitors the worse version until the end. A bandit shifts them to the better one while the test is still running. In return, the A/B test gives a cleaner answer to "how big is the difference?".
`);
W('diffusion-models',R`
Destroying a picture is easy: keep adding noise until only snow is left. Diffusion models learn the way back, removing a little noise at a time. Start with pure snow, and at the end you have a new picture.
We follow a single pixel with value $x_0=2$ and noise strength $\beta=0.1$ in each step.
# Add a little noise
$$ x_t=\sqrt{1-\beta_t}\;x_{t-1}+\sqrt{\beta_t}\;\epsilon\qquad\epsilon\sim\mathcal N(0,1)
$\epsilon$ is a random number from the standard bell. So: make the picture slightly weaker, and add some noise.
Why these roots? If the old value has variance 1, the new one has $(1-\beta)\times1+\beta\times1=1$ (numbers are squared in a variance, and the roots disappear). So the total strength stays the same, and nothing explodes.
# Jump straight to step t
For training we would need step 500, and calculating 500 steps is slow. Look at two steps in a row. With $\alpha=1-\beta$, the picture has been multiplied by $\sqrt{\alpha_1}\sqrt{\alpha_2}=\sqrt{\alpha_1\alpha_2}$. And for the noise the variances add:
$$ \alpha_2(1-\alpha_1)+(1-\alpha_2)=1-\alpha_1\alpha_2
The same pattern again! So multiply all the alphas together and call the result $\bar\alpha_t$ ("alpha bar"). Then a single step is enough:
$$ x_t=\sqrt{\bar\alpha_t}\;x_0+\sqrt{1-\bar\alpha_t}\;\epsilon\qquad\bar\alpha_t=\alpha_1\alpha_2\cdots\alpha_t
> After 3 steps: $\bar\alpha=0.9^3=0.729$. With $\epsilon=0.5$: $\sqrt{0.729}\times2+\sqrt{0.271}\times0.5=1.708+0.260=1.968$.
> After 50 steps: $\bar\alpha=0.005$. Only 7% of the picture is left ($\sqrt{0.005}$); the rest is snow.
# What does the network learn?
We have added the noise ourselves, so we know it exactly. The question for the network: "here is a noisy picture and the step number; which noise is in it?"
$$ L=\big\|\,\epsilon-\epsilon_\theta(x_t,t)\,\big\|^2
$\epsilon_\theta$ is the network's guess. So it is ordinary regression with MSE! That makes training so stable, quite unlike GANs.
> True noise 0.5, guess 0.4: loss 0.01.
One round of training: take a picture, choose a random step t, add noise, let the network guess, correct it.
# From the noise back to the picture
Solve the jump formula for $x_0$: subtract the noise, then divide.
$$ \hat x_0=\frac{x_t-\sqrt{1-\bar\alpha_t}\;\hat\epsilon}{\sqrt{\bar\alpha_t}}
> $\frac{1.968-0.521\times0.4}{0.854}=2.06$. Almost the original 2.
# Then why not in one go?
From pure snow the network can only guess very roughly, and you would get a blurry average of all possible pictures. So go only a small step in that direction, look again, guess again. With every step the picture becomes clearer, and the guess better.
> The original method (DDPM) uses about 1000 steps, faster ones (DDIM) about 20 to 50.
# How does the text get in?
The network also receives the text as embeddings, through attention. To make it follow the text more closely, let it guess twice, with and without the text, and exaggerate the difference (<b>classifier-free guidance</b>):
$$ \hat\epsilon=\epsilon_{\text{without}}+s\,(\epsilon_{\text{with}}-\epsilon_{\text{without}})
> Without 0.2, with 0.3, s = 7: $0.2+7\times0.1=0.9$. Larger s: closer to the text, but less variety.
`);
W('search-astar',R`
A navigation system looks for the shortest route. It could try every road in all directions. A* is cleverer: it first follows roads that look promising, and still guarantees the best route.
Roads: S–A 1, S–B 4, A–B 2, A–G 6, B–G 3. Start S, goal G. Estimated remaining distance h: S 5, A 4, B 2, G 0.
# Two numbers per place
g(n): what the way from the start to n has really cost so far. h(n): an <b>estimate</b> of what is still to come, such as the straight-line distance. Together, the estimated total length of a route through n:
$$ f(n)=g(n)+h(n)
> A: g = 1, h = 4, so f = 5: "a route via A will be about 5 long".
# The rule: always the smallest f next
Keep a list of places you know but have not yet examined (the "open" list). Take the one with the smallest f, and look at its neighbours.
# Found a better way? Correct it
For each neighbour m of n: would the way through n be shorter than what we knew before?
$$ \text{if }\ g(n)+\text{cost}(n,m)<g(m):\quad g(m)\leftarrow g(n)+\text{cost}(n,m)
Also remember where you came from (the "parent"), so that you can find the way back later.
# Go through it once
> <b>Examine S</b> (g = 0). A: g = 1, f = 5. B: g = 4, f = 6.
> <b>Smallest is A.</b> B via A: $1+2=3$, better than 4! B: g = 3, f = 5, parent A. G: $1+6=7$, f = 7.
> <b>Smallest is B</b> (f = 5). G via B: $3+3=6$, better than 7! G: f = 6, parent B.
> <b>Smallest is G</b> (f = 6). Reached.
> Follow the parents back: G ← B ← A ← S. Route <b>S–A–B–G, length 6</b>.
# Why not stop at the first sight of G?
After examining A we already knew a way to G of length 7. But B with f = 5 was still open: there might be something shorter, and there was. Only when G itself has the smallest f can nothing else be better.
# Why is the result guaranteed?
The condition: h must <b>never overestimate</b> the true remaining distance (this is called <b>admissible</b>). Suppose G is chosen with length f(G). Any other route must go through some open place n. Its real length is at least g(n) + h(n) = f(n), because h is at most the true rest. And $f(n)\ge f(G)$, since G was the smallest. So no other route is shorter.
> A bad estimate, h(B) = 10 (the truth is 3): after A, B has f = 13 and G has f = 7. G is chosen with length 7. Wrong! The better route was thrown away because of the exaggeration.
Straight-line distance is always admissible, because no road is shorter than a straight line.
# What does the estimate gain you?
h = 0 everywhere: no idea of the direction, searching in circles in all directions. That is <b>Dijkstra's algorithm</b>: correct but slow. h exactly right: it walks straight to the goal. In between: the closer h is to the truth without exceeding it, the fewer places are examined.
> On a grid where you can only go up/down/left/right, use $|\Delta x|+|\Delta y|$. From (0, 0) to (3, 4): 7. The straight line (5) would also be allowed, but is a worse estimate.
`);
W('explainability',R`
The model says "loan refused". Why? Shapley values share out the prediction fairly among the features, just as you would share a prize among the members of a team.
Average prediction: 50. For this customer: 90. Two features: income (A) and age (B). With A alone the model says 70, with B alone 60, with both 90.
# What is to be shared out?
Not the 90 but the <i>difference</i> from the average: $90-50=40$ points. How much of that is due to A, how much to B?
We write v(S) for the prediction if only the features in S are known.
> $v(\{\})=50$, $v(A)=70$, $v(B)=60$, $v(A,B)=90$.
# The problem: the order matters
Let the features enter the room one after another, and note how much each one changes the prediction.
> A first: $50\to70$ (<b>A +20</b>), then B: $70\to90$ (<b>B +20</b>).
> B first: $50\to60$ (<b>B +10</b>), then A: $60\to90$ (<b>A +30</b>).
A gets 20 one time and 30 the other. What is fair?
# The fair solution: average over all orders
> A: $\frac{20+30}2=25$. B: $\frac{20+10}2=15$. Together 40. It works out exactly!
"Income contributed +25, age +15." These are the <b>Shapley values</b> $\phi$ ("phi").
# The official formula
$$ \phi_j=\sum_{S\subseteq F\setminus\{j\}}\frac{|S|!\,(|F|-|S|-1)!}{|F|!}\,\big[v(S\cup\{j\})-v(S)\big]
It says exactly what we have just done. F: all features. S: those that were in the room before j. Square bracket: how much j changes things on entering. The fraction: in what share of all orders is exactly this group S there before j? $|S|!$ counts the orders of those before, $(|F|-|S|-1)!$ the orders of those after, and $|F|!$ all orders.
> For A: S = {} has the weight $\frac{0!\,1!}{2!}=\frac12$, S = {B} also $\frac12$. $\frac12(20)+\frac12(30)=25$.
# It always adds up
$$ \sum_j\phi_j=f(x)-E[f(X)]
In each order the steps lead from the average (50) to the prediction (90) without a gap. So every order adds up to 40, and so does the average.
# With a linear model it's easy
There the order plays no role (if the features are independent):
$$ \phi_j=w_j\,\big(x_j-E[x_j]\big)
Weight × how unusual the value is.
> Weight 3, your value 5, average 3: $3\times2=+6$.
# Why SHAP has to use tricks
With M features there are $2^M$ groups.
> 10 features: 1,024. 30 features: over a billion.
So the SHAP library estimates with samples, or uses shortcuts for special models (for trees there is a fast, exact method).
# Other tools
<b>Permutation importance</b> asks about the whole model, not a single case: shuffle one column and see how much worse it gets. <b>LIME</b> changes the input a little many times, watches the answers, and fits a simple straight-line model that is valid only near this one case. <b>Partial dependence</b> sets one feature to the same value for everybody, and plots the average prediction.
> Accuracy 0.90, after shuffling income 0.75: importance 0.15.
# Careful
All this explains the <b>model</b>, not the world. "Postcode +12" means that the model uses the postcode. It doesn't mean that moving house would change your creditworthiness.
`);
