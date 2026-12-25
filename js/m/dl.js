W('perceptron',R`
The perceptron is the smallest possible neural network: one neuron. It weighs up the evidence, says yes or no, and after each mistake it shifts its weights a little in the right direction.
We teach it OR: (0,0) → 0, (0,1) → 1, (1,0) → 1, (1,1) → 1. Start with $w=(0,0)$, $b=0$, learning rate $\eta=1$.
# Collect the evidence
Each input has a weight that says how important it is, and in which direction. Multiply and add, plus a bias b, which is the neuron's basic mood.
$$ z=w_1x_1+w_2x_2+\dots+b=w\cdot x+b
> Going out? Sunny (1) with weight 3, tired (1) with weight −2, b = 0: $z=3-2=1$.
# Decide
$$ \hat y=\begin{cases}1&\text{if }z>0\\0&\text{otherwise}\end{cases}
> z = 1 > 0, so yes, go out.
The border between yes and no is where z = 0. With two inputs that is a straight line.
# Learn from mistakes
$$ w\leftarrow w+\eta\,(y-\hat y)\,x\qquad b\leftarrow b+\eta\,(y-\hat y)
Look at $(y-\hat y)$. It has only three possible values. <b>0</b>: right answer, nothing changes. <b>+1</b>: it should have said yes, so add x to the weights. <b>−1</b>: it should have said no, so subtract x.
# Why does adding x help?
Look at the score for the same x after the change (with $\eta=1$):
$$ (w+x)\cdot x+(b+1)=\underbrace{w\cdot x+b}_{\text{old score}}+\underbrace{x\cdot x+1}_{\text{positive}}
$x\cdot x$ is a length squared, so never negative. The score has definitely gone up, towards yes. In the other case it goes down in the same way.
# Watch it learn OR
> Round 1: (0,0): z = 0, says 0, right. (0,1): z = 0, says 0, wrong! $w=(0,1)$, $b=1$. (1,0): z = 1, right. (1,1): right.
> Round 2: (0,0): z = 1, says 1, wrong! $b=0$. (0,1): right. (1,0): z = 0, wrong! $w=(1,1)$, $b=1$. (1,1): right.
> Round 3: (0,0): z = 1, wrong! $b=0$. The rest is right.
> Round 4: everything is right. Final: $w=(1,1)$, $b=0$, which means "yes if at least one input is 1". That is OR.
# Does it always work?
If a straight line can separate the two classes, it is proven that the perceptron finds one after a finite number of corrections. If not, it goes on changing for ever.
# The famous failure: XOR
XOR says yes if exactly one input is 1. Try to find weights:
> (0,0) → 0 needs $b\le0$. (0,1) → 1 needs $w_2+b>0$. (1,0) → 1 needs $w_1+b>0$.
> Add the last two: $w_1+w_2+2b>0$. Since $b\le0$, also $w_1+w_2+b>0$. But then (1,1) gives yes, and it should be no. Impossible!
Two neurons in between solve it: one learns OR, the other "not both", and a third combines them with AND. That is the birth of the multi-layer network.
`);
W('activation-functions',R`
Without a bend between the layers, a deep network is no better than a single layer. Activation functions provide this bend. Which one you choose decides how well the learning signal gets through.
# Why do we need a bend at all?
Two layers without activation: first $a=W_1x$, then $W_2a$. Put one into the other:
$$ W_2(W_1x)=(W_2W_1)\,x=W\,x
Two matrices multiplied are just one matrix. So 100 layers would equal one layer, able to draw only straight lines. A bend in between prevents this merging.
> 2 × (3x) = 6x: still a straight line. But 2 × max(0, 3x) has a corner.
# Sigmoid: squeeze between 0 and 1
$$ \sigma(z)=\frac1{1+e^{-z}}
Its slope: write it as $(1+e^{-z})^{-1}$ and use the chain rule. You get $\frac{e^{-z}}{(1+e^{-z})^2}$. Split it into two factors, $\frac1{1+e^{-z}}\cdot\frac{e^{-z}}{1+e^{-z}}$. The first is $\sigma$ and the second is $1-\sigma$:
$$ \sigma'(z)=\sigma(z)\,\big(1-\sigma(z)\big)
> z = 0: $0.5\times0.5=0.25$. That is the maximum! z = 5: $0.993\times0.007=0.007$.
So the learning signal shrinks to a quarter at best, and for large |z| to almost nothing ("saturated").
# Tanh: squeeze between −1 and 1
$$ \tanh z=\frac{e^z-e^{-z}}{e^z+e^{-z}}\qquad \text{slope}=1-\tanh^2z
Like a sigmoid but centred on 0, which makes training easier, and its slope is up to 1. It still saturates at the ends.
> tanh(0) = 0, slope 1. tanh(2) = 0.964, slope 0.07.
# ReLU: simply cut off the negative part
$$ \text{ReLU}(z)=\max(0,z)\qquad\text{slope}=\begin{cases}1&z>0\\0&z<0\end{cases}
Ridiculously simple, and the standard for hidden layers. For positive values the signal passes through undiminished, no matter how large z is. It is also very fast.
> ReLU(3) = 3, ReLU(−2) = 0.
Weak spot: if a neuron is negative for all inputs, its slope is always 0, and it never learns again ("dead").
# Repaired versions
<b>Leaky ReLU</b> keeps a small slope on the left: $\max(0.01z,z)$. <b>GELU</b> is $z\,\Phi(z)$, a rounded ReLU; it is used in transformers.
> Leaky ReLU(−2) = −0.02. GELU(1) = $1\times0.841=0.841$, GELU(−2) = $-2\times0.023=-0.046$.
# Softmax: scores become probabilities
For several classes we want positive numbers that add up to 1. $e^z$ makes everything positive, and dividing by the total makes the sum 1:
$$ \text{softmax}(z)_k=\frac{e^{z_k}}{\sum_je^{z_j}}
> Scores (2, 1, 0): $e$ to the power gives 7.39, 2.72, 1.00, total 11.11. Probabilities <b>0.665, 0.245, 0.090</b>.
Adding the same number to all the scores changes nothing, because it cancels at the top and bottom. Only the differences count.
# Which one goes where?
Hidden layers: ReLU, or GELU in transformers. The last layer depends on the task. A number: none. Yes/no: sigmoid. One of many classes: softmax. Several labels at once: a sigmoid for each.
`);
W('neural-network-forward',R`
A neural network is many simple neurons in rows. Each one does what you already know: multiply by weights, add, bend. The output of one row is the input of the next. "Forward pass" just means calculating from left to right.
Our network: 2 inputs, 2 hidden neurons with ReLU, 1 output with sigmoid. Input $x=(1,2)$.
# One neuron
$$ z=w_1x_1+w_2x_2+b\qquad a=g(z)
z is the raw score, g the activation function, and a ("activation") is what the neuron passes on.
> Neuron 1 has weights (1, 1), bias 0: $z=1+2=3$, $a=\text{ReLU}(3)=3$.
> Neuron 2 has weights (−1, 0.5), bias −1: $z=-1+1-1=-1$, $a=\text{ReLU}(-1)=0$.
# A whole layer at once
Put the weights of neuron 1 into row 1 of a matrix, neuron 2 into row 2. "Row times vector" is exactly the neuron's calculation. So one matrix multiplication does the entire layer:
$$ z=Wx+b\qquad\begin{bmatrix}1&1\\-1&0.5\end{bmatrix}\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}0\\-1\end{bmatrix}=\begin{bmatrix}3\\-1\end{bmatrix}
Then apply g to each number separately: (3, 0).
# What do the small raised numbers mean?
$W^{(2)}$ is not "W squared". The number in brackets is the layer number.
$$ z^{(l)}=W^{(l)}a^{(l-1)}+b^{(l)}\qquad a^{(l)}=g\big(z^{(l)}\big)
In words: take the output of the previous layer, multiply by the weights of this layer, add the bias, bend. The input counts as layer 0: $a^{(0)}=x$.
# The second layer
Its input is (3, 0). Its weights are (0.5, 2), and the bias is −1.
> $z=0.5\times3+2\times0-1=0.5$. Sigmoid: $\frac1{1+e^{-0.5}}=0.622$. The network says: 62% yes.
# Which shape must W have?
One row for each neuron in this layer, one column for each input into it:
$$ W^{(l)}:\ (\text{neurons here})\times(\text{neurons before})
> Layer 1: 2 × 2. Layer 2: 1 × 2. If shapes don't match, you have made a mistake somewhere.
# Counting parameters
Every neuron has one weight per input and one bias:
$$ n_{in}\times n_{out}+n_{out}
> Layer 1: $2\times2+2=6$. Layer 2: $2\times1+1=3$. Total 9.
> An image with 784 pixels into 128 neurons: $784\times128+128=100{,}480$.
# Many examples at once
Put 64 examples as rows in one table X. Then a single multiplication calculates everything for all 64. Because the examples are now rows, the formula is turned on its side: $Z=XW^T+b$. GPUs are built for exactly this.
# Why have layers at all?
Each layer builds on the one before it: from pixels to edges, from edges to shapes, from shapes to faces. More neurons per layer (width) means more patterns per level; more layers (depth) means more levels.
`);
W('backpropagation',R`
The network was wrong. Which of the thousands of weights is to blame, and how much? Backpropagation goes backwards from the error and shares out the blame, layer by layer. It is just the chain rule in a clever order.
Mini network: $x=2$, first weight $w_1=0.5$, ReLU, second weight $w_2=3$. No biases. The target is $y=5$.
# Go forward and remember everything
$$ z=w_1x,\quad h=\text{ReLU}(z),\quad p=w_2h,\quad L=\tfrac12(p-y)^2
> $z=1$, $h=1$, $p=3$, $L=\frac12(3-5)^2=2$. We predicted 3 and wanted 5.
We store z and h, because we need them on the way back.
# Start at the end: blame of the output
How does the loss change if p changes? The derivative of $\frac12(p-y)^2$ is $(p-y)$. This error signal is called $\delta$ ("delta"):
$$ \delta_2=\frac{\partial L}{\partial p}=p-y
> $\delta_2=3-5=-2$. Negative: a larger p would make the loss smaller.
# Blame of the last weight
$p=w_2h$. If $w_2$ rises by 1, p rises by h. Chain rule:
$$ \frac{\partial L}{\partial w_2}=\delta_2\cdot h
> $-2\times1=-2$.
Remember the pattern: <b>slope of a weight = error signal behind it × value in front of it</b>. It holds for every weight in every network.
# Pass the blame back
How does z affect the loss? Via h, then p. Two links: $\frac{\partial p}{\partial h}=w_2$ and $\frac{\partial h}{\partial z}=\text{ReLU}'(z)$. So multiply the signal by the weight it passes through, and by the slope of the bend:
$$ \delta_1=\delta_2\cdot w_2\cdot \text{ReLU}'(z)
> $-2\times3\times1=-6$. (With a negative z the slope would be 0, and the signal would end here.)
# Blame of the first weight
The same pattern as before: signal × incoming value.
$$ \frac{\partial L}{\partial w_1}=\delta_1\cdot x
> $-6\times2=-12$.
Check it by trying: $w_1=0.51$ gives $p=3.06$ and $L=1.882$. Change ÷ nudge $=-0.118/0.01=-11.8$. That matches −12.
# Improve the weights
$$ w\leftarrow w-\eta\frac{\partial L}{\partial w}
> $\eta=0.01$: $w_2=3+0.02=3.02$, $w_1=0.5+0.12=0.62$.
> New prediction: $3.02\times1.24=3.74$. The loss falls from 2 to 0.79. It is learning!
# Why backwards?
$\delta_2$ was used twice: for $w_2$ and for everything before it. Going backwards, each signal is calculated once and reused. If you nudged each weight separately, a network with a million weights would need a million forward passes. Backprop needs just one forward and one backward.
# With many neurons
Exactly the same, now with matrices. A neuron that feeds several others receives blame from all of them, so add it up. The transposed matrix $W^T$ does precisely that:
$$ \frac{\partial L}{\partial W^{(l)}}=\delta^{(l)}\,\big(a^{(l-1)}\big)^T\qquad \delta^{(l-1)}=\big(W^{(l)}\big)^T\delta^{(l)}\odot g'\big(z^{(l-1)}\big)
$\odot$ means "multiply entry by entry". Compare the pieces: signal × incoming value, and signal × weight × slope of the bend. Nothing new.
With sigmoid + cross-entropy, or softmax + cross-entropy, the first signal is again simply prediction − truth. PyTorch does all of this for you when you call loss.backward().
`);
W('loss-functions',R`
The loss is the network's exam mark: one number for how wrong it was. The network does whatever lowers this number, so your choice of loss decides what it learns.
# MSE: for numbers
$$ \text{MSE}=\frac1n\sum(y-\hat y)^2\qquad \frac{\partial}{\partial\hat y}(y-\hat y)^2=-2(y-\hat y)
The slope is proportional to the error: large mistakes pull hard, small ones gently.
> Errors 1 and 10 cost 1 and 100. The pull is 2 and 20.
# MAE: for numbers with outliers
$$ \text{MAE}=\frac1n\sum|y-\hat y|
Its slope is always +1 or −1, no matter how large the error is. So a crazy outlier pulls no harder than anyone else.
# What each one aims at: mean or median
Suppose you have to give a single number for 1, 2 and 9.
> MSE prefers the mean, 4: cost $9+4+25=38$. MAE prefers the median, 2: cost $1+0+7=8$. (With 4, MAE would cost 10.)
Why the median? With MAE every point pulls with equal strength. It is balanced when there are as many points on the left as on the right.
# Huber: the best of both
Squared for small errors, straight for large ones. The formula is chosen so that the two pieces join smoothly at $\delta$:
$$ \text{Huber}(e)=\begin{cases}\frac12e^2&|e|\le\delta\\ \delta\,(|e|-\frac12\delta)&|e|>\delta\end{cases}
> $\delta=1$: error 0.5 costs 0.125. Error 3 costs $1\times(3-0.5)=2.5$ instead of 4.5.
# Cross-entropy for yes/no
p is the predicted probability of "yes". If the answer is yes, the loss is $-\ln p$. If no, it is $-\ln(1-p)$. Written as one formula, where y switches the right half on:
$$ L=-\big[y\ln p+(1-y)\ln(1-p)\big]
> Truth yes. p = 0.9 costs 0.105, p = 0.5 costs 0.693, p = 0.01 costs 4.6.
It explodes for "sure but wrong". That is exactly what we want.
# Cross-entropy for many classes
The truth is 1 for the right class and 0 for the others, so only one term of the sum is left:
$$ L=-\sum_ky_k\ln p_k=-\ln p_{\text{correct class}}
> Cat 0.7, dog 0.2, bird 0.1. If it is a cat: 0.357. If it is a bird: 2.303.
# Why not MSE for classification?
With sigmoid + MSE, the slope contains the factor $p(1-p)$. If the network is completely wrong (p = 0.001 for a yes), this factor is 0.001, and it hardly learns, exactly when it should learn most. With cross-entropy the factor cancels, and the slope is simply $p-y$.
> Truth 1, p = 0.001. MSE slope: $2(0.001-1)\times0.001\approx-0.002$. Cross-entropy: $-0.999$. 500 times stronger.
# Where do these formulas come from?
Not from thin air. "Choose the weights that make the data most likely" (maximum likelihood), then take minus the log. If you assume bell-shaped noise, out comes MSE. With heavier tails (Laplace) it is MAE. With yes/no data it is cross-entropy.
`);
W('optimizers',R`
Gradient descent says "step downhill". But how large a step, and should you remember where you were going? Optimizers are improved ways of walking. Adam, the usual choice, combines two ideas: momentum, and a personal step size for each weight.
We write g for the current gradient of one weight.
# SGD: the plain version
$$ w\leftarrow w-\eta\,g
g is measured on a small batch, so it is a bit noisy. Two problems. In a narrow valley it bounces from wall to wall. And every weight gets the same learning rate, though some need big steps and others small ones.
# Momentum: a rolling ball
Don't use only today's gradient, but also keep part of the previous speed:
$$ v\leftarrow\beta v+g\qquad w\leftarrow w-\eta v
v is the velocity, and $\beta$ (usually 0.9) says how much of it is kept.
> The gradient is always 1: v = 1, 1.9, 2.71, 3.44, … up to 10. It speeds up.
> The gradient changes sign, 1, −1, 1, −1: v = 1, −0.1, 0.91, −0.18. The bouncing is damped.
Why 10? At the end v no longer changes: $v=0.9v+1$, so $v=\frac1{1-0.9}=10$.
# RMSProp: a personal step size
For each weight remember how large its gradients usually are. We average the squares, so the sign plays no role:
$$ s\leftarrow\beta_2s+(1-\beta_2)\,g^2\qquad w\leftarrow w-\eta\,\frac g{\sqrt s+\epsilon}
$\sqrt s$ is the typical size of g. Dividing by it leaves something of the order of 1. So all weights move at a similar pace. ($\epsilon$ is tiny and only prevents division by 0.)
> One weight has gradient 100, another 0.1. With plain SGD, the steps differ by a factor of 1000. With RMSProp ($\beta_2=0.9$, first step): $\frac{100}{\sqrt{1000}}=3.16$ and $\frac{0.1}{\sqrt{0.001}}=3.16$. Equal.
# Adam: both together
$$ m\leftarrow\beta_1m+(1-\beta_1)\,g\qquad v\leftarrow\beta_2v+(1-\beta_2)\,g^2
m is the average gradient (the direction, like momentum), and v is the average square (the size, like RMSProp).
# The strange correction
m and v start at 0. So at the beginning they are far too small:
> First gradient 4: $m=0.1\times4=0.4$, though the average so far is clearly 4.
After t steps with constant g, m is exactly $(1-\beta_1^t)\,g$. So divide that factor out:
$$ \hat m=\frac m{1-\beta_1^t}\qquad\hat v=\frac v{1-\beta_2^t}
> $\hat m=\frac{0.4}{0.1}=4$. And $v=0.001\times16=0.016$, $\hat v=\frac{0.016}{0.001}=16$. After many steps $\beta^t$ is nearly 0, and the correction disappears by itself.
# The Adam step
$$ w\leftarrow w-\eta\,\frac{\hat m}{\sqrt{\hat v}+\epsilon}
> $0.001\times\frac4{\sqrt{16}}=0.001$. The first step is always about as large as $\eta$, whether the gradient is 4 or 4000.
The usual settings are $\beta_1=0.9$, $\beta_2=0.999$, $\epsilon=10^{-8}$, $\eta=0.001$.
# Two finishing touches
<b>AdamW</b> additionally shrinks every weight a tiny bit in each step, $w\leftarrow w-\eta\lambda w$, against overfitting. <b>Schedules</b> change $\eta$ during training: start small (warm-up), then full speed, then slowly down to 0, so that it settles calmly at the bottom.
`);
W('vanishing-gradients',R`
Play "whispers" through 50 people: if each one speaks a little more quietly, nothing arrives at the end. That is what happens to the learning signal in deep networks. The first layers hear nothing and do not learn.
# Where does it come from?
From backpropagation: in each layer the signal is multiplied by (weight × slope of the activation). Over L layers that is a long product:
$$ \text{signal at layer 1}\ \propto\ \prod_{l=2}^L w^{(l)}\,g'\big(z^{(l)}\big)
Long products are extreme: they almost always go to 0 or to infinity.
> 0.5 to the power 20: 0.000001. 1.5 to the power 20: 3325. Only near 1 does it stay healthy.
# Sigmoid is to blame
Its slope is at most 0.25. Even in the best case (with weights of 1):
> 10 layers: $0.25^{10}\approx0.000001$. The first layer learns a million times more slowly than the last.
# Cure 1: ReLU
Its slope is 1 for positive values, and $1\times1\times1\dots$ stays 1. Now only the weights matter.
# Cure 2: start with weights of the right size
A neuron adds up n inputs: $z=w_1a_1+\dots+w_na_n$. If the weights are random with mean 0 and independent, the variances add up:
$$ \text{Var}(z)=n\cdot\text{Var}(w)\cdot E[a^2]
We want the signal to stay equally strong from layer to layer. So the factor $n\cdot\text{Var}(w)$ must be 1:
$$ \text{Var}(w)=\frac1{n_{in}}\quad\text{(Xavier, for tanh)}
ReLU throws away the negative half, and so half of the energy. Make up for it with a factor of 2:
$$ \text{Var}(w)=\frac2{n_{in}}\quad\text{(He, for ReLU)}
> 200 inputs with ReLU: variance $2/200=0.01$, so draw weights with SD 0.1. With SD 1 the signal would grow 10-fold in each layer. With SD 0.01 it would shrink to a tenth.
# Cure 3: a shortcut (residual connection)
Let the layer calculate only a <i>change</i>, and add the input itself again:
$$ a_{\text{new}}=a+F(a)
Take the derivative. The first part gives 1:
$$ \frac{\partial a_{\text{new}}}{\partial a}=1+F'(a)
Thanks to that 1, the signal always has a free road back, even when $F'$ is almost 0. This is why networks with 100 and more layers work.
> $F'=0.01$, 50 layers. Without a shortcut: $0.01^{50}$, practically 0. With one: $1.01^{50}=1.64$.
# Cure 4: normalise
BatchNorm and LayerNorm bring the values in every layer back to mean 0 and SD 1, so nothing can drift away.
# If it explodes: clipping
If the length of the gradient is greater than a limit c, shorten it to c. The direction stays the same:
$$ g\leftarrow c\cdot\frac g{\|g\|}\quad\text{if }\|g\|>c
> g = (30, 40), length 50, limit 5: it becomes (3, 4).
`);
W('dropout-batchnorm',R`
Two helpers for training. Dropout switches off random neurons, so that nobody can rely on a single colleague. Batch normalisation keeps the numbers in every layer in a comfortable range.
# Dropout: switch off at random
In each training step, every neuron is switched off with probability p. That is done with a mask m of zeros and ones:
$$ \tilde a=\frac{m\odot a}{1-p}\qquad m_i=\begin{cases}0&\text{with probability }p\\1&\text{otherwise}\end{cases}
($\odot$: multiply entry by entry.)
> $a=(2,4,6,8)$, p = 0.5, mask (1, 0, 1, 1): $(2,0,6,8)/0.5=(4,0,12,16)$.
# Why divide by 1 − p?
If half are missing, the next layer receives only half as much on average. In real use nobody is missing, and it would suddenly get twice as much as it is used to. So make up for it during training. Check the average of one neuron:
$$ E[\tilde a_i]=p\cdot0+(1-p)\cdot\frac{a_i}{1-p}=a_i
The average is right. So at test time you just switch dropout off and do nothing else.
# Why does it help?
The network can't learn "neuron 17 knows it". The knowledge has to be spread out. You can also see it like this: in every step you train a different, smaller network, and in the end you use the average of them all, like a random forest. Usually p is 0.1 to 0.5.
# BatchNorm: the problem
Layer 5 learns from the output of layer 4. But layer 4 is changing all the time. It is like learning to shoot at a moving target. So bring the numbers back to a standard range every time.
# BatchNorm: four small steps
Take one neuron and its values for all m examples in the batch.
$$ \mu_B=\frac1m\sum x_i\qquad\sigma_B^2=\frac1m\sum(x_i-\mu_B)^2\qquad\hat x_i=\frac{x_i-\mu_B}{\sqrt{\sigma_B^2+\epsilon}}
That is just the z-score: mean 0, SD 1. ($\epsilon$ is tiny, against division by 0.)
> Values 2, 4, 6, 8: mean 5, variance $\frac{9+1+1+9}4=5$, SD 2.236. Result: −1.34, −0.45, 0.45, 1.34.
Fourth step: maybe mean 0 and SD 1 isn't ideal for this layer. So let it choose its own scale $\gamma$ and shift $\beta$, which are learned like weights:
$$ y_i=\gamma\,\hat x_i+\beta
> $\gamma=2$, $\beta=3$: 0.32, 2.11, 3.89, 5.68.
# What happens in real use?
Then there may be only one example, and a mean over one value makes no sense. So during training we keep a running average of $\mu_B$ and $\sigma_B^2$, and use these fixed numbers later. That is why you must call model.eval() in PyTorch. Forgetting it is a classic mistake.
# LayerNorm: the same thing sideways
BatchNorm: one neuron, across all examples. LayerNorm: one example, across all its neurons. The formulas are the same, but it needs no batch. So it suits texts of different length and is the standard in transformers.
> A table with 32 examples (rows) × 64 neurons (columns). BatchNorm calculates 64 means, one per column. LayerNorm calculates 32, one per row.
`);
W('convolution',R`
How do you find an edge in a photo? Take a small stencil, slide it over the image, and at each place measure how well it fits. That is a convolution. The network learns the stencils by itself.
Image (light left, dark right): $\begin{bmatrix}1&1&0\\1&1&0\\1&1&0\end{bmatrix}$. Stencil K: $\begin{bmatrix}1&-1\\1&-1\end{bmatrix}$.
# One position
Lay the stencil on the top left corner. Multiply each number by the one beneath it, and add everything.
> $1(1)+1(-1)+1(1)+1(-1)=0$. No difference between left and right, so no edge.
Slide one step to the right:
> $1(1)+0(-1)+1(1)+0(-1)=2$. Light on the left, dark on the right: edge found!
# Slide over everything
Do the same one row lower. The results form a new, smaller image, called a <b>feature map</b>:
$$ Y=\begin{bmatrix}0&2\\0&2\end{bmatrix}
It shows <i>where</i> there is an edge: on the right.
# The formula
$$ Y_{ij}=\sum_u\sum_vX_{i+u,\,j+v}\;K_{uv}+b
(i, j) is the position of the stencil in the image. (u, v) runs over the cells inside the stencil. So: "add up, over all the cells of the stencil, image value × stencil value", plus a bias b.
# How big is the result?
Image width n, stencil width f. The left edge of the stencil can be at position 1, 2, …, up to $n-f+1$. So the result is $n-f+1$ wide.
<b>Padding</b> p: put p rows of zeros around the image. It becomes n + 2p wide. <b>Stride</b> s: jump s cells at a time instead of 1, giving fewer positions. Together:
$$ \text{size}=\Big\lfloor\frac{n+2p-f}s\Big\rfloor+1
($\lfloor\ \rfloor$ means round down.)
> n = 3, f = 2, p = 0, s = 1: $\frac11+1=2$. As we saw.
> n = 28, f = 3, p = 1, s = 1: $27+1=28$. The size stays the same ("same padding").
> n = 28, f = 3, p = 1, s = 2: $\lfloor13.5\rfloor+1=14$. Halved.
# Colour images and many stencils
A colour image has 3 layers (red, green, blue). So the stencil has 3 layers too, and everything is added into <b>one</b> number. With 16 stencils you get 16 feature maps: one for vertical edges, one for horizontal ones, and so on.
# Counting parameters
A stencil has $f\times f\times C_{in}$ weights and 1 bias, and there are $C_{out}$ of them:
$$ (f\cdot f\cdot C_{in}+1)\cdot C_{out}
> $3\times3$, 3 input channels, 16 stencils: $(27+1)\times16=448$.
The image size doesn't appear! The same stencil is used everywhere (<b>weight sharing</b>), since an edge is an edge, top left or bottom right.
> A normal layer from a 224 × 224 × 3 image to only 16 neurons would need 2.4 million.
# Pooling
Make the map smaller: divide it into 2 × 2 blocks and keep only the largest number of each. This says "there was an edge somewhere here" and forgets the exact place. No weights needed.
> $\begin{bmatrix}1&5\\2&0\end{bmatrix}\to5$.
`);
W('cnn-architecture',R`
A CNN is a stack of convolutions. At the front it sees tiny edges, further back eyes and wheels, and at the end whole objects. Here we follow an image through the network and count at every station.
Input: a handwritten digit, 28 × 28 pixels, grey (1 channel). Output: 10 classes.
# The building block
Convolution (find patterns) → BatchNorm (calm the numbers) → ReLU (bend). Repeat one to three times, then pooling, which halves the width and height.
We need two formulas:
$$ \text{size}=\frac{n+2p-f}s+1\qquad\text{parameters}=(f^2C_{in}+1)\,C_{out}
# Station 1: 8 stencils of 3 × 3, padding 1
> Size: $\frac{28+2-3}1+1=28$. Output 28 × 28 × 8. Parameters: $(9\times1+1)\times8=80$.
> Pooling 2 × 2: 14 × 14 × 8. No parameters.
# Station 2: 16 stencils of 3 × 3, padding 1
Each stencil now looks at all 8 maps from before, so $C_{in}=8$.
> Output 14 × 14 × 16. Parameters: $(9\times8+1)\times16=1168$. After pooling: 7 × 7 × 16.
See the pattern: the image gets smaller (28 → 14 → 7), and the number of maps grows (1 → 8 → 16). Less "where", more "what".
# The head: make a decision
Lay all the numbers in one long row ("flatten"), then a normal layer with 10 outputs, then softmax.
> $7\times7\times16=784$ numbers. Parameters: $784\times10+10=7850$. Total: $80+1168+7850=9098$.
Most of them sit in the last layer! So modern networks often take the average of each map first (<b>global average pooling</b>): 16 numbers instead of 784, and only 170 parameters.
# How much of the image does a neuron see?
With one 3 × 3 convolution, a neuron sees 3 × 3 pixels. A neuron in the next layer sees 3 × 3 of those, which reach out one more on each side: 5 × 5. This is the <b>receptive field</b>. Each further 3 × 3 layer adds 2.
> 1 layer: 3. 2 layers: 5. 3 layers: 7.
# Why several small ones instead of one big one?
Three 3 × 3 layers see just as much as one 7 × 7. Compare the weights per channel pair:
> $3\times9=27$ against 49. Almost half, and with three bends instead of one. Cheaper and smarter.
# Very deep: ResNet
Strangely, a plain network with 56 layers was worse than one with 20, even on the training data. The signal did not get through. The cure is a shortcut:
$$ y=x+F(x)
If a block has nothing useful to add, it simply learns F = 0 and lets x pass. So extra layers can no longer do harm. That made 100 and more layers possible.
If x and F(x) have different numbers of channels, they can't be added. Then a 1 × 1 convolution on the shortcut makes them fit.
`);
W('rnn',R`
When you read a sentence, you keep in mind what came before. A recurrent network does the same: it reads word by word and carries along a small memory, which it updates each time.
A tiny one with single numbers: $W_h=0.5$, $W_x=1$, $b=0$. Input: 1, 0, 0.
# One step
The new memory $h_t$ is made from two things: the old memory and the new input. Weigh both, add, bend:
$$ h_t=\tanh(W_h\,h_{t-1}+W_x\,x_t+b)
t is the position in the sequence. Tanh keeps the memory between −1 and 1, otherwise it could grow without end.
> $h_1=\tanh(0.5\times0+1)=0.762$.
> $h_2=\tanh(0.5\times0.762+0)=\tanh(0.381)=0.363$.
> $h_3=\tanh(0.5\times0.363+0)=0.180$.
You can see the first input echoing on, and getting weaker.
# The output
If you need an answer at this step, read it from the memory: $\hat y_t=W_yh_t+c$. For "is this review positive?", one answer at the very end is enough.
# The same weights at every step
$W_h$ and $W_x$ are the same at step 1 and at step 100. So the network can read texts of any length and needs only a few parameters.
> Input size 50, memory 100: $100\times100+100\times50+100=15{,}100$, for 5 words or 5000.
# Training: unroll it
Draw each step separately, side by side. Now it looks like an ordinary deep network with one layer per word (which all share the same weights). Then do normal backpropagation, from the last word to the first. This is called "backpropagation through time". Since the weights are shared, add up their slopes from all the steps.
# Why it forgets
How much does an early memory still affect a later one? From one step to the next (chain rule; the slope of tanh is $1-h^2$):
$$ \frac{\partial h_t}{\partial h_{t-1}}=W_h\,(1-h_t^2)
Over many steps these factors are multiplied:
$$ \frac{\partial h_T}{\partial h_k}=\prod_{t=k+1}^TW_h\,(1-h_t^2)
> From step 1 to 3: $0.5(1-0.132)\times0.5(1-0.032)=0.434\times0.484=0.21$.
> Over 20 steps with about 0.45 each: 0.0000001. The first word is forgotten.
In "The <b>keys</b>, which I left yesterday in the kitchen of my old flat, <b>are</b> gone", the network would no longer know at "are" that it was about keys.
If the factors are larger than 1, the signal explodes instead. Against that, gradient clipping helps. Against forgetting, you need another design: LSTM.
# Forms of use
Many → one: rate a review. Many → many: the part of speech of each word. Sequence → sequence: translate. Bidirectional: one network reads forwards, another backwards, and both memories are joined.
`);
W('lstm-gru',R`
A simple RNN rewrites its entire memory at every step, so it soon forgets. An LSTM has a notebook instead. At each step it decides: what do I cross out, what do I add, and what do I read aloud?
Numbers for one memory cell: old content $c=2$.
# A gate is a tap
A gate is a number between 0 (closed) and 1 (open), and you multiply by it. A sigmoid makes it from the previous output $h_{t-1}$ and the new input $x_t$:
$$ \text{gate}=\sigma\big(W[h_{t-1},x_t]+b\big)
The square brackets mean: put both lists one after the other. Each gate has its own weights and learns when to open.
> Content 2, gate 0.9: 1.8 gets through. Gate 0: nothing.
# Forget gate: what do I cross out?
$f_t$ says how much of the old content stays.
> $f=0.9$: keep 90%. If a new sentence starts, it could be 0.1.
# Input gate: what do I write down?
Two things: a suggestion $\tilde c_t=\tanh(\dots)$ between −1 and 1, and a gate $i_t$ that says how much of it is written down.
> Suggestion 0.8, gate 0.5: write down 0.4.
# Update the notebook
$$ c_t=f_t\odot c_{t-1}+i_t\odot\tilde c_t
In words: new = what was kept + what was added. ($\odot$ multiplies entry by entry, since each cell has its own taps.)
> $0.9\times2+0.5\times0.8=1.8+0.4=2.2$.
# Output gate: what do I say?
Not everything in the notebook matters right now.
$$ h_t=o_t\odot\tanh(c_t)
> $o=0.5$: $0.5\times\tanh(2.2)=0.5\times0.976=0.488$.
# Why this remembers for longer
The important part is the <b>plus</b> in the update. How does the new content depend on the old, along this direct path?
$$ \frac{\partial c_t}{\partial c_{t-1}}=f_t
No weight matrix, no tanh slope. If the network wants to remember something, it sets f near 1, and the signal survives.
> 100 steps with f = 0.99: $0.99^{100}=0.37$. The simple RNN with 0.45 per step: practically 0.
Good to know: start the bias of the forget gate at about 1, so that it is open at the beginning.
# GRU: the smaller sister
Only two gates and no separate notebook. One gate $z_t$ does both jobs: whatever is added must be crossed out elsewhere, so the shares add up to 1:
$$ h_t=(1-z_t)\odot h_{t-1}+z_t\odot\tilde h_t
A second gate, "reset", decides how much of the past goes into the suggestion $\tilde h_t$.
> Old 0.6, suggestion −0.2, z = 0.25: $0.75(0.6)+0.25(-0.2)=0.40$.
# Counting parameters
Each gate is a small layer with h + x inputs, h outputs and h biases. The LSTM has 4 such layers (3 gates + suggestion), the GRU has 3:
$$ \text{LSTM}:4\big(h(h+x)+h\big)\qquad\text{GRU}:3\big(h(h+x)+h\big)
> x = 50, h = 100: one layer has $100\times150+100=15{,}100$. LSTM 60,400, GRU 45,300. The GRU is faster and often just as good.
`);
W('embeddings',R`
A computer cannot do anything with the word "cat". An embedding gives each word a list of numbers, a place on a map of meaning. Words that mean similar things lie close together.
# The naive way: one-hot
Vocabulary: cat, dog, car. Each word gets a 1 in its own place.
> cat = (1, 0, 0), dog = (0, 1, 0), car = (0, 0, 1).
Two problems. With 50,000 words, each list has 50,000 entries. And cat · dog = 0, just like cat · car. It knows nothing about meaning.
# Better: a short list per word
Write a table E with one row per word and d columns (such as 300). Multiplying a one-hot vector by it just picks out one row:
$$ (0,1,0)\begin{bmatrix}0.9&0.8\\0.8&0.9\\-0.7&0.2\end{bmatrix}=(0.8,\ 0.9)
So nobody really multiplies; you just look up row number i. The numbers in the table are ordinary weights, and they are learned.
# How similar are two words?
The cosine of the angle between their arrows:
$$ \cos=\frac{e_a\cdot e_b}{\|e_a\|\,\|e_b\|}
> cat · dog: $\frac{0.72+0.72}{1.204\times1.204}=0.99$. Almost the same direction.
> cat · car: $\frac{-0.63+0.16}{1.204\times0.728}=-0.54$. Something quite different.
# How are the numbers learned?
"You shall know a word by the company it keeps." Cat and dog both occur near "feed", "fur" and "vet". <b>word2vec</b> makes a game of it: given a word, guess its neighbours. For a true pair the dot product should be large, for a random pair small.
$$ L=-\ln\sigma(e_{cat}\cdot u_{fur})-\ln\sigma(-e_{cat}\cdot u_{\text{random word}})
u is a second table for words in the role of neighbours. $\sigma$ (sigmoid) turns the dot product into "probability that they belong together". The first part becomes small when the true pair fits, the second when the random pair doesn't.
> Dot product 2 with "fur": $-\ln0.881=0.127$. Dot product 1 with "tax": $-\ln\sigma(-1)=-\ln0.269=1.313$. So above all, "tax" gets pushed away.
Because cat and dog have the same neighbours, they are pulled to the same place. Nobody ever told the computer that both are animals.
# Calculating with meaning
Directions can stand for properties. Suppose the first number means "royal" and the second "male":
> king (0.9, 0.9) − man (0.1, 0.9) + woman (0.1, 0.1) = (0.9, 0.1): royal, not male. The nearest word is queen.
In reality the directions are not labelled so neatly, but the trick often works.
# Counting parameters
$$ V\times d
> 50,000 words × 300 = 15 million numbers.
# One word, several meanings
"Bank" of a river, "bank" with money: the table has just one row for both. Modern models (BERT, GPT) use the table only as a start, and then change each vector according to the sentence, by means of attention. Then the two banks end up in different places.
`);
W('attention',R`
"The animal didn't cross the street because <b>it</b> was tired." What does "it" refer to? Attention lets each word look at all the others and take what it needs from the ones that matter.
One word asks, and three words can answer.
# Three roles: query, key, value
Think of a library. The <b>query</b> is what you are looking for. The <b>key</b> is what it says on the spine of a book. The <b>value</b> is what's inside. Every word plays all three roles, and gets its three vectors by multiplication with learned tables:
$$ q=xW_Q\qquad k=xW_K\qquad v=xW_V
> Our query q = (1, 0). Keys: $k_1=(1,0)$, $k_2=(0,1)$, $k_3=(1,1)$. Values, just one number each: 10, 20, 40.
# How well does the key fit the query?
Dot product: large if both point in the same direction.
> $q\cdot k_1=1$, $q\cdot k_2=0$, $q\cdot k_3=1$.
# Why divide by √d?
$$ s_{ij}=\frac{q_i\cdot k_j}{\sqrt{d_k}}
A dot product adds up $d_k$ products. If each has variance 1, the sum has variance $d_k$ and SD $\sqrt{d_k}$. With 512 dimensions, that means values of about ±23. In a softmax, one word would then get 100% and all the others 0, and the slope would be 0: no learning. Dividing by the SD brings the values back to normal size.
> $d_k=2$: scores $\frac1{1.414}=0.707$, 0, 0.707.
# From scores to shares: softmax
$$ \alpha_{ij}=\frac{e^{s_{ij}}}{\sum_me^{s_{im}}}
All are positive and add to 1: "how do I divide my attention?"
> $e^{0.707}=2.028$, $e^0=1$, $2.028$. Total 5.056. Shares: <b>0.401, 0.198, 0.401</b>.
# Collect the answer
A weighted average of the values:
$$ o_i=\sum_j\alpha_{ij}\,v_j
> $0.401(10)+0.198(20)+0.401(40)=4.01+3.96+16.04=24.0$.
In a sentence, that is how the vector of "it" takes in a lot of "animal". From then on it knows what it stands for.
# All words at once
Put all the queries as rows into Q, all the keys into K, all the values into V. $QK^T$ then contains each query times each key, a table of n × n scores:
$$ \text{Attention}(Q,K,V)=\text{softmax}\!\Big(\frac{QK^T}{\sqrt{d_k}}\Big)V
The famous formula is just the four steps above, for everybody at the same time.
# Several heads
One head might look for "who is doing it?", another for "when?". So do the whole thing h times with separate, smaller tables, lay the results side by side, and mix them with one more matrix.
> 512 dimensions, 8 heads: each works with 64. The total effort stays about the same.
# Don't look into the future
When writing text, a word must not see those that come later, or it would simply copy the answer. So set these scores to −∞ before the softmax, because $e^{-\infty}=0$.
> Scores (1, 2, −∞): shares 0.27, 0.73, 0.
# The price
Everybody looks at everybody: $n^2$ scores.
> 1,000 words: 1 million. 10,000 words: 100 million. Ten times the text, a hundred times the work.
`);
W('transformers',R`
A transformer repeats two steps many times: first all the words talk to each other (attention), then each one thinks for itself (a small network). That is the engine in GPT, BERT and co.
# Input: meaning + position
Each token gets its embedding, a list of d numbers. But attention doesn't care about order: for it, "dog bites man" and "man bites dog" are the same. So we add a pattern that shows the position.
# Position as a set of clocks
$$ PE_{(pos,2i)}=\sin\frac{pos}{10000^{2i/d}}\qquad PE_{(pos,2i+1)}=\cos\frac{pos}{10000^{2i/d}}
Think of clock hands. For i = 0 the hand turns quickly, and for larger i more and more slowly, like second, minute and hour hands. Together they give each position its own unique pattern. A pair (sin, cos) is the position of one hand.
> d = 4, position 1: first pair $\sin1=0.841,\ \cos1=0.540$. The divisor of the second pair is $10000^{2/4}=100$: $\sin0.01=0.010,\ \cos0.01=1.000$.
> Position 0: (0, 1, 0, 1). All hands at the start.
Many newer models use other methods (learned positions, RoPE), but for the same purpose.
# One block, step 1: talk to each other
$$ x\leftarrow x+\text{MHA}\big(\text{LN}(x)\big)
From the inside out. LN: normalise, so the numbers stay calm. MHA: multi-head attention, where each word gathers what it needs. <b>x +</b>: add the result to the original (a shortcut). So nothing gets lost, and the learning signal has a free road back.
# One block, step 2: think
$$ x\leftarrow x+\text{FFN}\big(\text{LN}(x)\big)\qquad\text{FFN}(x)=W_2\,\text{GELU}(W_1x+b_1)+b_2
A small two-layer network, applied to each word on its own. First it gets wider (4 times), then bends, then narrow again. Much of what the model knows seems to be stored here.
> d = 512: 512 → 2048 → 512.
The output has the same shape as the input. So you can stack as many blocks as you like.
# At the end: which word comes next?
Turn the last vector into one score per word of the vocabulary, then softmax. Done.
# Two families
<b>Encoder</b> (BERT): each word sees all the others, before and after. Good for understanding and classifying. <b>Decoder</b> (GPT): each word sees only what came before. Good for writing. <b>Both</b> (T5): one reads, the other writes, as in translation.
# How many parameters?
Attention: 4 tables (Q, K, V and the mixing at the end), each d × d: $4d^2$. FFN: one table d × 4d and one 4d × d: $8d^2$. (Biases are small, so we leave them out.)
$$ \text{per block}\approx12\,d^2
> GPT-2 small: d = 768, 12 blocks. $12\times768^2=7.1$ million per block, times 12 = 85 million. Plus the word table $50257\times768=38.6$ million. Together about <b>124 million</b>, which is the official number.
`);
W('autoencoders',R`
Describe a picture to a friend on the phone using only 10 words, and they draw it. If the drawing looks right, your 10 words contained the essentials. An autoencoder learns such short descriptions by itself.
# Two halves
$$ z=f_\phi(x)\qquad\hat x=g_\theta(z)
The <b>encoder</b> f squeezes the input x into a short code z. The <b>decoder</b> g tries to rebuild x from it. $\phi$ and $\theta$ are just names for the weights of the two halves.
> Mini example: encoder "average of both numbers", decoder "write it down twice". x = (4, 6) → z = 5 → $\hat x=(5,5)$.
# The goal: come out as you went in
$$ L=\|x-\hat x\|^2
> $(4-5)^2+(6-5)^2=2$. For x = (5, 5) it would be 0.
No labels are needed: the input itself is the right answer. Why isn't it trivial? Because z is too small to simply copy everything. The network must find out what the data has in common.
> 784 pixels → 32 numbers → 784 pixels.
Without bends (activation functions), it finds the same directions as PCA. With them, also curved ones.
# Variation: remove noise
Give it a spoiled image, but ask for the clean one. Then it has to know what images normally look like, and it learns more robust features.
# The problem if you want to invent
Take a random z and decode it: usually garbage. The codes of real images are scattered about somewhere, with holes in between where the decoder was never trained.
# VAE: a cloud instead of a point
The variational autoencoder gives not one point per image but a small cloud: a mean $\mu$ and a spread $\sigma$. From it we draw at random. So the decoder must cope with the whole area around it, and the holes are filled.
$$ z=\mu+\sigma\,\epsilon\qquad\epsilon\sim\mathcal N(0,1)
Why written like this? You can't differentiate "draw at random". Here the randomness sits in $\epsilon$ alone, and $\mu$ and $\sigma$ are ordinary numbers with slopes 1 and $\epsilon$. That is the <b>reparameterisation trick</b>.
> $\mu=1$, $\sigma=0.5$, drawn $\epsilon=-0.4$: $z=1-0.2=0.8$.
# Keep the clouds together
Otherwise the network would cheat: tiny clouds, far apart, and we would have holes again. So we pay a price if a cloud differs from the standard bell (mean 0, SD 1). The KL divergence between the two bells comes out as:
$$ KL=\tfrac12\big(\sigma^2+\mu^2-1-\ln\sigma^2\big)
> $\mu=0,\sigma=1$: $\frac12(1+0-1-0)=0$, free. $\mu=1,\sigma=0.5$: $\frac12(0.25+1-1+1.386)=0.82$.
$\mu^2$ pulls the cloud to the centre. $\sigma^2-\ln\sigma^2$ is smallest at $\sigma=1$, so it must be neither too narrow nor too wide.
$$ \text{total loss}=\text{rebuild error}+KL
# Invent something new
Now the codes together form a neat bell around 0 with no holes. So draw z from the standard bell, decode it, and you have a new image that has never existed.
`);
W('gans',R`
A forger paints fake banknotes, and a detective tries to spot them. Both get better by fighting each other. In the end the fakes are so good that the detective can only guess.
# The two players
<b>Generator</b> G: takes random numbers z and makes an image G(z). <b>Discriminator</b> D: looks at an image and gives the probability that it is real, between 0 and 1.
# The score of the game
D wants D(x) near 1 for real images and D(G(z)) near 0 for fakes. With logs, just like yes/no cross-entropy:
$$ V=E_x\big[\ln D(x)\big]+E_z\big[\ln(1-D(G(z)))\big]
E means "average over many images". The best possible value is 0; the more often the detective is wrong, the more negative it gets.
> Real image: D = 0.9. Fake: D = 0.2. $V=\ln0.9+\ln0.8=-0.105-0.223=-0.33$. A good detective.
> Better fake, D = 0.6: $-0.105+\ln0.4=-1.02$. The forger has gained.
$$ \min_G\max_D V
Read: D pushes the score up, G pushes it down.
# What would the perfect detective do?
Look at one particular image x. It occurs among real ones with density $a=p_{data}(x)$, among fakes with $b=p_g(x)$. D chooses its number D to make $a\ln D+b\ln(1-D)$ as large as possible. Take the derivative and set it to 0:
$$ \frac aD-\frac b{1-D}=0\ \Rightarrow\ a(1-D)=bD\ \Rightarrow\ D^*=\frac a{a+b}
That is common sense: the share of real ones among all images that look like this.
> Such an image is found 0.3 times among real ones and 0.1 times among fakes: $D^*=\frac{0.3}{0.4}=0.75$.
# When is the game over?
If the fakes have exactly the same distribution as the real images, then a = b everywhere, and $D^*=\frac12$. The detective is flipping a coin. The score is then:
> $\ln0.5+\ln0.5=-1.386$. That is the lowest value the generator can force against a perfect detective.
# How do you train?
Take turns. Step 1: freeze G and teach D with real and fake images (ordinary classification). Step 2: freeze D and change G so that D is fooled. The learning signal flows through D back into G. So the detective tells the forger what gave him away!
# A trick for a slow start
At first the fakes are awful, and D(G(z)) is about 0.01. The slope of $\ln(1-D)$ there is only about −1: weak. So train G to make $\ln D(G(z))$ large instead. That has the same goal, but the slope is $\frac1D=100$: strong, just when it is needed.
# Why GANs are difficult
<b>Mode collapse:</b> the forger finds one banknote that works and paints nothing else. <b>Imbalance:</b> if the detective is too good, the forger learns nothing; if too bad, also nothing. <b>No clear end:</b> the loss does not simply go down, since two are fighting. Look at the images to judge. Improvements such as the WGAN loss and spectral normalisation make it more stable. Today, diffusion models are often used instead.
`);
W('transfer-learning',R`
Someone who can play the piano learns the organ quickly. In the same way, a network that has seen a million photos already knows edges, textures and shapes. You only need to teach it the last bit for your own task.
Example: a network with 25.6 million weights (ResNet-50). Your task: 3 types of flowers, 300 photos.
# Cut the network in two
The front part (<b>backbone</b>) turns an image into a list of features. The last layer (<b>head</b>) decides. The old head knows 1000 classes that you don't need. Replace it with a new one.
$$ \text{image}\ \to\ \underbrace{\text{backbone}}_{\text{keep}}\ \to\ 2048\text{ features}\ \to\ \underbrace{\text{head}}_{\text{new}}\ \to\ 3\text{ classes}
# Option 1: train only the head
Freeze the backbone, which means that its weights are not changed. Then you are really just doing a logistic regression on 2048 very good features.
> Head: $2048\times3+3=6147$ weights instead of 25.6 million. That is 0.02%.
300 photos can't pin down 25 million weights; the network would learn them by heart. For 6147, a bit of regularisation is enough.
# Option 2: fine-tune
Unfreeze the last layers, or all of them, and continue training gently. "Gently" is the key: a small learning rate.
$$ w\leftarrow w-\eta\,g\qquad\eta\text{ about 10 to 100 times smaller than usual}
Why? The new head starts with random numbers, so at first the errors are large and meaningless. With large steps they would ruin the good weights within minutes.
> A weight of 0.50, gradient 2. $\eta=0.1$: 0.30, knowledge destroyed. $\eta=0.0001$: 0.4998, a careful correction.
Best order: first train only the head until it is reasonable, and then unfreeze.
# Different speeds for different layers
Early layers recognise edges, which every image has, so hardly change them. Late layers recognise special things, such as dog noses, so change them more.
> For example: front 0.00001, middle 0.0001, head 0.001.
# Which option should I take?
<b>Little data, similar images:</b> only the head. <b>Little data, very different images</b> (X-rays): use features from an earlier layer, because the late ones are too specialised. <b>Much data, similar:</b> fine-tune everything. <b>Much data, very different:</b> fine-tune everything too; the old weights are still a better start than random ones.
# Don't forget: same preparation
The backbone was trained with images of a certain size and scale. Use exactly the same mean and SD to normalise, or it will see something unfamiliar.
> ImageNet, red channel: $\frac{x-0.485}{0.229}$.
# With large language models
Even fine-tuning all the weights would be too expensive there. So people train small additional matrices and leave the rest frozen (LoRA, see the topic on fine-tuning).
`);
