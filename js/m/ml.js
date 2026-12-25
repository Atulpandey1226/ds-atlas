W('linear-regression',R`
We have dots on a graph and want the straight line that passes closest to all of them. "Closest" must be made precise: for each dot, measure how far the line misses it, square the misses, add them up, and choose the line with the smallest total. The rest is only finding out which line that is.
Data for the whole page: hours studied x = 1, 2, 3, 4, 5 and marks y = 2, 4, 5, 4, 5.
# What is a line?
A straight line needs just two numbers: where it starts and how steep it is.
$$ \hat y=b_0+b_1x
$b_0$ is the <b>intercept</b>: the height at x = 0. $b_1$ is the <b>slope</b>: how much y goes up when x goes up by 1. The hat on $\hat y$ means "predicted". Plain y is what really happened.
> Try a guess: $b_0=1$, $b_1=1$. For 2 hours we predict $1+1\times2=3$ marks.
Our whole task is to find the best $b_0$ and $b_1$.
# How wrong is the line at one point?
Take real minus predicted. This is called the <b>error</b> or <b>residual</b>: the vertical gap between the dot and the line.
$$ e_i=y_i-\hat y_i=y_i-(b_0+b_1x_i)
The little i is only the number of the student: 1st, 2nd, 3rd…
> Student 2 studied 2 hours and got 4 marks. We predicted 3, so $e_2=4-3=1$: the line is 1 too low here.
# One number for the whole line
We have five errors but need a single score. Simply adding them is no good, because +3 and −3 would cancel and look perfect. So <b>square</b> each error first (it becomes positive, and big misses count much more), then add:
$$ \text{SSE}=\sum_{i=1}^n e_i^2=\sum_{i=1}^n\big(y_i-b_0-b_1x_i\big)^2
SSE stands for "sum of squared errors". Smaller is better.
> For our guess, the predictions are 2, 3, 4, 5, 6 and the errors 0, 1, 1, −1, −1. SSE $=0+1+1+1+1=4$. Can another line do better?
# The plan: find the bottom of a bowl
Notice that x and y are fixed data. The things that can change are $b_0$ and $b_1$. If you plot SSE for every possible pair, you get a bowl. At its bottom the surface is flat, so the slope is 0 in both directions. So: take the derivative with respect to $b_0$, set it to 0; do the same with $b_1$; solve the two equations.
# First derivative: with respect to b₀
Look at one term, $(y_i-b_0-b_1x_i)^2$. It is "something squared", so use the chain rule: 2 × something × (derivative of the something). Inside, $b_0$ has a minus sign in front, so its derivative is −1. That is where the −2 comes from. Do this for all the terms and add:
$$ \frac{\partial\,\text{SSE}}{\partial b_0}=-2\sum_i(y_i-b_0-b_1x_i)=0
The −2 cannot make it zero, so the sum must be zero. Split the sum into three. Adding the constant $b_0$ n times gives $nb_0$:
$$ \sum y_i-n\,b_0-b_1\sum x_i=0
Divide everything by n. Remember that $\frac{\sum y_i}n$ is just the average $\bar y$, and likewise for x:
$$ \bar y-b_0-b_1\bar x=0\quad\Rightarrow\quad b_0=\bar y-b_1\bar x
Lovely: as soon as we know the slope, we get the intercept for free. It also says that the best line always goes through the average point $(\bar x,\bar y)$.
> $\bar x=\frac{15}5=3$, $\bar y=\frac{20}5=4$. So $b_0=4-3b_1$.
# Second derivative: with respect to b₁
Same chain rule. This time, inside the bracket, $b_1$ is multiplied by $-x_i$, so the inner derivative is $-x_i$ and an extra $x_i$ appears:
$$ \frac{\partial\,\text{SSE}}{\partial b_1}=-2\sum_ix_i(y_i-b_0-b_1x_i)=0
Now replace $b_0$ by $\bar y-b_1\bar x$ from the previous step, and collect the y parts and the x parts:
$$ \sum_ix_i\big[(y_i-\bar y)-b_1(x_i-\bar x)\big]=0
Move the $b_1$ part to the other side and divide:
$$ b_1=\frac{\sum x_i(y_i-\bar y)}{\sum x_i(x_i-\bar x)}
# Make it tidy
In both sums we may replace the front $x_i$ by $(x_i-\bar x)$. Why? The extra piece is $\bar x\sum(y_i-\bar y)$, and deviations from an average always add to 0. So nothing changes, and we get the famous formula:
$$ b_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}=\frac{S_{xy}}{S_{xx}}
Read it in words. Top: do x and y move together? Bottom: how much does x move at all? So the slope is "how much y moves per unit of movement in x". Exactly what a slope should be.
# Put the numbers in
> $x-\bar x$: −2, −1, 0, 1, 2
> $y-\bar y$: −2, 0, 1, 0, 1
> Multiply the pairs: 4, 0, 0, 0, 2. So $S_{xy}=6$.
> Square the first row: 4, 1, 0, 1, 4. So $S_{xx}=10$.
> $b_1=6/10=0.6$ and $b_0=4-0.6\times3=2.2$.
> The best line is $\hat y=2.2+0.6x$. Each extra hour is worth 0.6 marks.
Check it: predictions 2.8, 3.4, 4.0, 4.6, 5.2 give errors −0.8, 0.6, 1.0, −0.6, −0.2. Their squares add up to <b>2.4</b>, better than the 4 of our guess. And no line at all can go below 2.4.
# Is the line any good? R²
Compare with the laziest possible prediction: say "4" (the average) for everybody. Its squared error is called SST:
$$ \text{SST}=\sum(y_i-\bar y)^2\qquad R^2=1-\frac{\text{SSE}}{\text{SST}}
SSE/SST is the share of the error that is <i>left</i> after using the line. So 1 minus it is the share that the line removed. 1 is perfect; 0 is no better than the average.
> SST $=4+0+1+0+1=6$. $R^2=1-\frac{2.4}6=0.6$. Hours explain 60% of the differences in marks.
# When can you trust it?
You can always draw the line. But p-values and confidence intervals are right only if: the relation really is roughly straight; the errors do not influence each other; the errors are about equally large everywhere; and they are roughly bell-shaped. Plot the errors against x. You want to see a shapeless cloud. A curve or a funnel is a warning.
`);
W('multiple-regression',R`
A house price depends on area and bedrooms and age, not on just one thing. We give each feature its own slope. With many features the sums become a mess, so we use matrices, which are only a tidy way to write the same thing.
Data (x₁, x₂, y): (0, 0, 1), (1, 0, 3), (0, 1, 4), (1, 1, 6).
# One slope per feature
$$ \hat y=b_0+b_1x_1+b_2x_2+\dots+b_px_p
Start with $b_0$, then add each feature times its own weight. p is the number of features.
$b_1$ tells you: if $x_1$ goes up by 1 <b>while all other features stay the same</b>, y changes by $b_1$. The part in bold matters.
# Write all rows at once
Put the data in a table X, one row per example. We want $b_0$ to be handled like the others, so we give it a column too, one that is always 1 (because $b_0=b_0\times1$).
$$ X=\begin{bmatrix}1&0&0\\1&1&0\\1&0&1\\1&1&1\end{bmatrix}\quad b=\begin{bmatrix}b_0\\b_1\\b_2\end{bmatrix}\quad y=\begin{bmatrix}1\\3\\4\\6\end{bmatrix}\qquad \hat y=Xb
Row times column gives $1\cdot b_0+x_1b_1+x_2b_2$, just the formula above. The single short expression $Xb$ holds all the predictions.
# The error, in matrix form
$y-Xb$ is the list of all the errors. The sum of the squares of a list is the list dotted with itself, and in matrix writing that is "transpose times itself":
$$ \text{SSE}=(y-Xb)^T(y-Xb)
It is the same SSE as with one feature. Nothing new.
# Set the slope to zero
With one feature, the derivatives were $-2\sum e_i$ and $-2\sum x_ie_i$: "−2 × (column) · (errors)", once for the column of 1s and once for the column of x. With more features, it is that for every column. $X^T$ has the columns of X as its rows, so all of them together are:
$$ \nabla_b\,\text{SSE}=-2X^T(y-Xb)=0
In words: at the best answer, the errors have a zero dot product with every feature. Nothing useful is left in them.
# The normal equations
Drop the −2, multiply out, and move one part across:
$$ X^TX\,b=X^Ty
This is an ordinary system of p + 1 equations with p + 1 unknowns. To get b alone, multiply by the inverse:
$$ b=(X^TX)^{-1}X^Ty
> $X^TX=\begin{bmatrix}4&2&2\\2&2&1\\2&1&2\end{bmatrix}$ and $X^Ty=(14,\ 9,\ 10)$.
> Equations: $4b_0+2b_1+2b_2=14$; $\ 2b_0+2b_1+b_2=9$; $\ 2b_0+b_1+2b_2=10$.
> Second minus third: $b_1-b_2=-1$. Half of the first: $2b_0+b_1+b_2=7$; subtract it from the second: $b_1=2$. So $b_2=3$ and $b_0=1$.
> Model: $\hat y=1+2x_1+3x_2$. For (1, 1) it gives 6. Correct.
# Adjusted R²: a fine for useless features
Adding any feature, even random numbers, can never lower the normal $R^2$, because the model may always give it weight 0. So we add a penalty for the number of features:
$$ R^2_{adj}=1-(1-R^2)\frac{n-1}{n-p-1}
More features make the bottom smaller, the fraction bigger, and the result lower, unless the feature really helped.
> $R^2=0.80$, n = 50. With p = 3: $1-0.2\times\frac{49}{46}=0.787$. With p = 20: $1-0.2\times\frac{49}{29}=0.662$.
# When features copy each other
Suppose you include height in cm and height in inches. The model can shift weight from one to the other without changing any prediction, so there is no single best answer. In matrix terms $X^TX$ has (almost) no inverse, and the weights become wild and unreliable. This is <b>multicollinearity</b>.
To detect it, predict feature j from the other features and look at how well it works, $R_j^2$:
$$ \text{VIF}_j=\frac1{1-R_j^2}
> $R_j^2=0$ gives 1 (no problem). 0.9 gives 10 (a warning): the variance of that weight is 10 times larger than it would be otherwise.
The cure: drop one of the twins, combine them, or use Ridge.
`);
W('regularization',R`
A model with freedom will bend itself around every accident in the data, and it needs large weights to do so. Regularisation puts a price on large weights: "you may use them, but only if they pay for themselves".
Data (no intercept, one feature): x = 1, 2, 3 and y = 2, 4, 7. So $\sum xy=2+8+21=31$ and $\sum x^2=14$.
# Without a penalty
Minimise $\sum(y_i-wx_i)^2$. By the chain rule the derivative is $-2\sum x_i(y_i-wx_i)$. Set it to 0: $\sum x_iy_i=w\sum x_i^2$, so
$$ w=\frac{\sum x_iy_i}{\sum x_i^2}
> $w=31/14=2.214$.
# Ridge: add the squared weights
$$ \text{loss}=\sum(y_i-\hat y_i)^2+\lambda\sum_jw_j^2
The first part says "fit the data", the second says "stay small". $\lambda$ ("lambda") sets how important the second one is. $\lambda=0$ means no penalty; a huge $\lambda$ pushes everything towards 0.
# Solve Ridge
The penalty $\lambda w^2$ adds its derivative $2\lambda w$. So:
$$ -2\sum x_i(y_i-wx_i)+2\lambda w=0
Divide by 2 and collect everything with w on one side: $w\sum x_i^2+\lambda w=\sum x_iy_i$. Take w out:
$$ w_{ridge}=\frac{\sum x_iy_i}{\sum x_i^2+\lambda}
The only change is a $\lambda$ added at the bottom. A bigger bottom means a smaller w. But the top is not 0, so w never becomes exactly 0.
> $\lambda=2$: $31/16=1.938$. $\lambda=14$: $31/28=1.107$. $\lambda=1000$: 0.031.
With many features, the same steps give $w=(X^TX+\lambda I)^{-1}X^Ty$. Adding $\lambda$ on the diagonal also repairs the case where $X^TX$ has no inverse.
# Lasso: add the absolute weights
$$ \text{loss}=\sum(y_i-\hat y_i)^2+\lambda\sum_j|w_j|
For positive w, $|w|=w$ and the derivative of the penalty is simply $\lambda$, a constant push that does not get weaker as w shrinks. (With Ridge the push $2\lambda w$ fades away near 0.)
# Solve Lasso
$-2\sum x_i(y_i-wx_i)+\lambda=0$ gives:
$$ w_{lasso}=\frac{\sum x_iy_i-\lambda/2}{\sum x_i^2}
This time something is <b>subtracted at the top</b>, so the top can reach 0. Beyond that point the formula would turn negative, but there the penalty pushes back the other way, so w stays at exactly 0. (For a negative $\sum xy$, it is the mirror image.)
> $\lambda=10$: $\frac{31-5}{14}=1.857$. $\lambda=62$: $\frac{31-31}{14}=0$. The feature has been thrown out.
# Same story as a picture
Think of a budget: "the total size of the weights may not exceed t". For Ridge the allowed region is a circle, for Lasso a diamond whose corners lie on the axes. Blow up an error ellipse until it just touches the region. With the diamond, it usually touches at a corner, and at a corner some weights are 0.
So use Lasso to pick out a few features, and Ridge when many features each help a little. <b>Elastic Net</b> uses both penalties.
# Three practical rules
<b>Scale the features first.</b> If height is measured in km its weight must be huge, and it would be punished unfairly. <b>Do not penalise the intercept</b>; it is only the general level. <b>Choose λ by cross-validation</b>: try 0.01, 0.1, 1, 10, 100 and keep the one with the lowest validation error. (Some books put 1/n or ½ in front of the error sum, so their λ has a different scale.)
`);
W('logistic-regression',R`
We want to predict yes or no, and preferably with a probability: "80% likely to pass". A straight line can give 1.7 or −0.4, which are not probabilities. So we take the line and bend it so that it always stays between 0 and 1.
Example: $z=2x-3$, where x is hours studied. One student with x = 2 passed (y = 1).
# Start with a score
As in linear regression, multiply the features by weights and add:
$$ z=w\cdot x+b
z may be any number. Large positive = strong yes. Large negative = strong no. Zero = no idea.
> $z=2\times2-3=1$: leaning towards yes.
# Bend it: the sigmoid
We need a function that turns any number into something between 0 and 1. First make it positive: $e^z$. Then divide by itself plus 1, so it stays below 1. This is the sigmoid, written $\sigma(z)$. (Dividing top and bottom by $e^z$ gives the second form.)
$$ p=\sigma(z)=\frac{e^z}{1+e^z}=\frac1{1+e^{-z}}
> z = 0 gives $\frac12$. z = 1 gives $\frac1{1+0.368}=0.731$. z = 5 gives 0.993. z = −5 gives 0.007.
Our student has a 73% chance of passing.
# What does the score mean? Log-odds
Odds are "chance of yes ÷ chance of no". From the formula, $p=\frac{e^z}{1+e^z}$ and $1-p=\frac1{1+e^z}$. Divide them and the bottoms cancel:
$$ \frac p{1-p}=e^z\qquad\Rightarrow\qquad \ln\frac p{1-p}=z
So the straight line predicts the <b>logarithm of the odds</b>. If $x_j$ goes up by 1, z goes up by $w_j$, and the odds are multiplied by $e^{w_j}$.
> w = 2: each extra hour multiplies the odds of passing by $e^2=7.4$.
# How good is a prediction? The likelihood
If the student passed (y = 1), we want a large p. If not (y = 0), we want a large $1-p$. One formula covers both cases, because a power of 0 gives 1 and switches that part off:
$$ p^{\,y}\,(1-p)^{1-y}
> y = 1: $p^1(1-p)^0=p$. y = 0: $p^0(1-p)^1=1-p$.
# Turn it into a loss
Take the log (it brings the powers down) and add a minus sign, so that small = good:
$$ L=-\big[y\ln p+(1-y)\ln(1-p)\big]
Only one of the two halves is ever active.
> Passed and p = 0.731: $L=-\ln0.731=0.313$. If we had said 0.01, the loss would be 4.6. Being sure and wrong is expensive.
# The slope of the loss, one link at a time
The chain is: w → z → p → L. We need three slopes. Take y = 1, so $L=-\ln p$.
Loss with respect to p: $-\frac1p$. The sigmoid has the neat slope $\frac{dp}{dz}=p(1-p)$. And z = wx + b has slope x with respect to w. Multiply:
$$ \frac{\partial L}{\partial w}=-\frac1p\cdot p(1-p)\cdot x=-(1-p)\,x=(p-1)\,x
The p cancelled! With y = 0 you get $p\,x$ in the same way. Both are the same formula:
$$ \frac{\partial L}{\partial w}=(p-y)\,x\qquad\frac{\partial L}{\partial b}=p-y
In words: <b>(prediction − truth) × input</b>. If the prediction is right, there is no change.
# One training step
> $p-y=0.731-1=-0.269$. Slopes: $-0.269\times2=-0.538$ for w and −0.269 for b.
> With $\eta=0.5$: $w=2+0.269=2.269$ and $b=-3+0.135=-2.866$.
> New score 1.672, so p = 0.842. More confident in the right answer, and the loss falls from 0.313 to 0.172.
There is no direct formula for the best w as in linear regression, but the loss is a bowl, so repeating this step gets there.
# Where is the border?
We say yes when $p\ge0.5$. That happens exactly when $z\ge0$. So the border is $w\cdot x+b=0$: a point, a straight line or a flat plane, never a curve.
> $2x-3=0$ gives x = 1.5 hours.
You may move the threshold. For a dangerous disease you might already say yes at p = 0.1.
`);
W('knn',R`
Tell me who your friends are and I will tell you who you are. To predict for a new point, find the k most similar examples you know and copy their answer. There is no training at all.
Known points: A(1, 1) red, B(2, 1) red, C(4, 3) blue, D(5, 4) blue, E(3, 2.5) blue. The new point is Q(2, 2).
# What does "similar" mean?
Similar = a small distance. For each feature take the difference, square it, add up, take the root (Pythagoras):
$$ d(Q,A)=\sqrt{(q_1-a_1)^2+(q_2-a_2)^2+\dots}
> $d(Q,A)=\sqrt{(2-1)^2+(2-1)^2}=1.41$
> $d(Q,B)=\sqrt{0+1}=1.00$
> $d(Q,C)=\sqrt{4+1}=2.24$
> $d(Q,D)=\sqrt{9+4}=3.61$
> $d(Q,E)=\sqrt{1+0.25}=1.12$
# Sort and take the k nearest
We write $N_k(x)$ for "the set of the k nearest neighbours of x".
> Order: B (red), E (blue), A (red), C (blue), D (blue). For k = 3: $N_3=\{B,E,A\}$.
# For categories: vote
The class that occurs most often among the neighbours wins. The share of votes serves as a probability.
> k = 3: 2 red, 1 blue, so <b>red</b> with probability $2/3$. But k = 5: 2 red, 3 blue, so <b>blue</b>. The answer depends on k!
# For numbers: average
$$ \hat y=\frac1k\sum_{i\in N_k}y_i
"i ∈ N_k" means: only for those i that are among the neighbours.
> Neighbours sold for 50, 60 and 70: predict 60.
You can give close neighbours more say, with weight $1/d$: multiply each value by its weight, add, and divide by the total weight.
> Distances 1, 2, 4: weights 1, 0.5, 0.25. $\frac{50+30+17.5}{1.75}=55.7$, closer to the nearest one.
# How to choose k
<b>k = 1:</b> you copy a single neighbour. If that one is a mistake in the data, you are wrong too. The border is ragged (high variance). <b>k = everybody:</b> you always answer with the most common class and ignore the point (high bias). In between is best; find it by cross-validation. For two classes use an odd k, so no vote can tie.
# Scale the features first
With age (0–100) and income (0–100,000), the distance would be nothing but income. Standardise all the features before you begin.
# The curse of dimensionality
In many dimensions, "near" stops meaning anything. Suppose data is spread evenly in a cube with side 1, and you want a small cube containing 10% of it. In d dimensions its side must be $0.1^{1/d}$:
> d = 1: 0.10. d = 2: 0.32. d = 10: 0.79. d = 100: 0.98.
With 100 features, your "neighbourhood" stretches over 98% of the range of every feature. Those are no neighbours at all. So reduce the number of features first, for example with PCA.
`);
W('naive-bayes',R`
Is this email spam? Look at each word and ask: does it occur more often in spam or in normal mail ("ham")? Then multiply all these hints together. Training is nothing but counting.
Data: 10 emails, 4 spam and 6 ham. "free" is in 3 spam and 1 ham. "meeting" is in 1 spam and 4 ham. The new email contains "free" but not "meeting".
# Turn the question round with Bayes
We want P(spam given these words). Counting gives us the reverse: P(words given spam). Bayes' theorem connects them (c = class, x = the email):
$$ P(c\mid x)=\frac{P(x\mid c)\,P(c)}{P(x)}
> Before reading: P(spam) = 4/10 = 0.4 and P(ham) = 0.6. These are the <b>priors</b>.
# The problem, and the naive solution
P(x | c) is the chance of exactly this combination of words. With thousands of words, almost every email is unique, so you cannot count it. So we pretend that, within a class, each word appears independently of the others. Then the probabilities simply multiply:
$$ P(x\mid c)=P(x_1\mid c)\times P(x_2\mid c)\times\dots=\prod_jP(x_j\mid c)
That is not true ("credit" and "card" like to go together), which is why it is called <b>naive</b>. But we only need to know which class is bigger, and that usually still comes out right.
# Skip the bottom part
P(x) is the same for spam and for ham, so it does not change who wins. Leave it out and compare the scores:
$$ \text{score}(c)=P(c)\times\prod_jP(x_j\mid c)
> Spam: $0.4\times\frac34\times\frac34=0.225$. (3 of 4 spams have "free"; 3 of 4 do not have "meeting".)
> Ham: $0.6\times\frac16\times\frac26=0.033$.
Spam wins clearly.
# Get real probabilities back
The two probabilities must add to 1, so divide each score by their total:
> $P(\text{spam}\mid x)=\frac{0.225}{0.225+0.033}=0.871$.
# The zero problem
Suppose "lottery" never appeared in ham. Then P(lottery | ham) = 0, and since we multiply, the whole score becomes 0, whatever the other words say. One unseen word overrules everything. The cure is to pretend that you have seen every possibility once more than you really did (<b>Laplace smoothing</b>):
$$ P(x_j\mid c)=\frac{\text{count}+1}{n_c+K}
K is the number of possible values (here 2: word present or absent). We add 1 for each of them on top, so we must add K at the bottom for the probabilities to still sum to 1.
> P(free | spam) $=\frac{3+1}{4+2}=0.667$ instead of 0.75. P(free | ham) $=\frac{1+1}{6+2}=0.25$ instead of 0.167.
> New scores: spam $0.4\times\frac46\times\frac46=0.178$, ham $0.6\times\frac28\times\frac38=0.056$. P(spam) = 0.760. More careful, same verdict.
# Use logs for long texts
500 words with probability 0.01 each: $0.01^{500}$ is so tiny that the computer turns it into 0. Logs turn the product into a sum of ordinary numbers, and the bigger one still wins:
$$ \log P(c)+\sum_j\log P(x_j\mid c)
# Three kinds
<b>Bernoulli:</b> is the word there, yes or no (as here). <b>Multinomial:</b> how many times is it there. <b>Gaussian:</b> for numbers such as height; for each class store the mean and SD, and use the height of the bell curve as $P(x_j\mid c)$.
`);
W('decision-trees',R`
A decision tree plays "20 questions" with the data. At each step it picks the yes/no question that sorts the classes best. All the maths is about one thing: how do you measure how mixed a group is?
A group has 10 people: 6 bought (Yes), 4 did not (No).
# Measure the mess: Gini
Draw two people at random (putting the first back). What is the chance that they are <b>different</b>? Both Yes: $0.6^2$. Both No: $0.4^2$. Different is whatever remains:
$$ G=1-\sum_kp_k^2
$p_k$ is the share of class k. If everyone is the same, G = 0 (<b>pure</b>). With two classes the worst is 0.5, half and half.
> $G=1-(0.36+0.16)=0.48$. Quite mixed.
# Or measure it with entropy
Entropy is the average surprise when you draw one person:
$$ H=-\sum_kp_k\log_2p_k
Again 0 when pure; the maximum is 1 bit for two classes. In practice both measures nearly always choose the same question.
> $-0.6\log_2 0.6-0.4\log_2 0.4=0.442+0.529=0.971$.
# Try a question
"Age under 30?" divides the group in two. How mixed are the two parts together? Take a weighted average, since a big group matters more:
$$ \text{after}=\frac{n_L}nG_L+\frac{n_R}nG_R
> Left: 4 Yes, 0 No, so $G_L=0$. Right: 2 Yes, 4 No, so $G_R=1-\left(\frac26\right)^2-\left(\frac46\right)^2=0.444$.
> After: $\frac4{10}\times0+\frac6{10}\times0.444=0.267$.
# How much did the question help?
$$ \text{gain}=G_{\text{before}}-\text{after}
> $0.48-0.267=0.213$.
> Another question, "is a member?", gives 3 Yes / 2 No on both sides. Each has $G=0.48$, so the gain is 0: useless.
With entropy, the same difference is called <b>information gain</b>.
> $0.971-\frac6{10}\times0.918=0.420$ bits.
# Which questions does it try?
All of them. For a number like age, sort the values and try a cut between each pair of neighbours. For every feature and every cut, calculate the gain. The best one wins.
> Ages 22, 25, 31, 40: try cuts at 23.5, 28 and 35.5.
# Repeat in each part
Treat the left and right parts as new, smaller problems. The tree is <b>greedy</b>: it takes the best question now and never goes back, even if another first question would have led to a better tree in the end.
# When to stop
If it never stops, it ends with one person per leaf: perfect on the training data, useless on new data. So limit the depth, require a minimum number per leaf, or stop when the gain is tiny. A new case drops down to a leaf and gets the majority class there (or the average, if you predict a number).
# Pruning: grow first, then cut back
Let the tree grow large, then add a fee $\alpha$ for each leaf, where $|T|$ is the number of leaves and R(T) the error:
$$ R_\alpha(T)=R(T)+\alpha\,|T|
A branch survives only if it reduces the error by more than its leaves cost.
> α = 0.01: a split that adds one leaf and lowers the error by 0.004 is cut; one that lowers it by 0.03 stays.
# Predicting numbers
Exactly the same, but "mixed" now means "the values are spread out". Use the variance: choose the cut after which the numbers inside each part are closest to their own average.
> Prices 10, 12, 50, 52: variance 401. Cut in the middle: each half has variance 1. An excellent question.
`);
W('random-forest',R`
One decision tree is moody: change a few rows and you get a different tree. So grow hundreds of different trees and let them vote. The individual mistakes cancel, provided the trees do not all make the same ones.
# Why voting helps
5 trees, each right 70% of the time and independent. The majority is right if 3, 4 or 5 of them are right. That is a binomial:
> $P(3)=10\times0.7^3\times0.3^2=0.309$, $P(4)=5\times0.7^4\times0.3=0.360$, $P(5)=0.7^5=0.168$.
> Together 0.837. Five mediocre trees make one good committee.
The catch is the word "independent". Five copies of the same tree would still be right 70% of the time.
# Trick 1: give every tree different data
Each tree gets a <b>bootstrap sample</b>: draw n rows from your n rows, with replacement. Some occur twice, some not at all. So every tree sees a slightly different world.
# Trick 2: hide some features at each question
If one feature is very strong, every tree would ask about it first, and all the trees would look alike. So at each split only m randomly chosen features are allowed. Usual choices: $m=\sqrt p$ for classification, and about $p/3$ for numbers.
> p = 16 features: each split may look at only 4 of them.
# Combine
Classes: the majority vote. Numbers: the average of all B trees.
$$ \hat f(x)=\frac1B\sum_{b=1}^B\hat f_b(x)
# How much does averaging calm things down?
Say each tree has variance $\sigma^2$. For independent trees, the variance of the average is $\sigma^2/B$. But our trees are related, with correlation $\rho$ ("rho"). Write the variance of a sum as all the variances plus all the pairs: B terms of $\sigma^2$, and $B(B-1)$ ordered pairs with covariance $\rho\sigma^2$. Divide by $B^2$:
$$ \text{Var}=\frac{B\sigma^2+B(B-1)\rho\sigma^2}{B^2}=\rho\,\sigma^2+\frac{1-\rho}B\,\sigma^2
The second part shrinks as you add trees. The first part does <b>not</b>. It is a floor that depends only on how similar the trees are.
> $\sigma^2=4$, $\rho=0.3$: B = 1 gives 4. B = 10 gives 1.48. B = 100 gives 1.23. B = 10,000 gives 1.20. The floor is $0.3\times4=1.2$.
That is why the two tricks matter: they lower $\rho$. And it is why more trees never cause overfitting; after a while they just stop helping.
# A free test: out-of-bag error
Each bootstrap sample misses about 37% of the rows, because $(1-\frac1n)^n\approx e^{-1}\approx0.37$. For each row, let only the trees that never saw it vote. Compare with the truth, and you have an honest error estimate without a separate validation set.
> With 500 trees, each row is judged by about 184 trees that did not train on it.
# Which features mattered?
<b>Impurity importance:</b> add up all the gain that each feature brought in all trees. Fast, but it favours features with many different values. <b>Permutation importance:</b> shuffle one column, which destroys its information, and see how much the score drops.
> Accuracy 0.90. After shuffling income: 0.78, so its importance is 0.12. After shuffling shoe size: 0.90, so 0.
`);
W('gradient-boosting',R`
Play golf. The first shot lands somewhere near the hole. The second starts from there and covers what is left. The third covers what is still left. Boosting does this with small trees: each new tree predicts the <b>remaining error</b> of all the trees before it.
Data: x = 1, 2, 3 and y = 3, 5, 10. Learning rate $\nu=0.5$.
# First shot: a constant
Start with a single number for everybody. For squared errors the best one is the average.
$$ F_0(x)=\bar y
> $F_0=\frac{3+5+10}3=6$.
# What is left?
Calculate truth minus prediction for each row: the <b>residuals</b>.
$$ r_i=y_i-F_0(x_i)
> $3-6=-3$, $5-6=-1$, $10-6=4$. Mean squared error: $\frac{9+1+16}3=8.67$.
# Train a small tree on what is left
The target for the new tree $h_1$ is not y but r. A small tree is enough; here it is a single question ("stump").
> "x ≤ 2?" Left: the average of −3 and −1 is −2. Right: 4. So $h_1$ says −2, −2, 4.
# Add it, but only partly
$$ F_1(x)=F_0(x)+\nu\cdot h_1(x)
$\nu$ ("nu") is the learning rate. Taking only a part of each correction looks wasteful, but one tree also copies noise. With many small careful steps, the noise averages out.
> x = 1 and 2: $6+0.5(-2)=5$. x = 3: $6+0.5(4)=8$.
> New residuals: −2, 0, 2. MSE: $\frac{4+0+4}3=2.67$, down from 8.67.
# Repeat
Fit the next tree to −2, 0, 2, add half of it, and so on, M times:
$$ F_m(x)=F_{m-1}(x)+\nu\,h_m(x)
The final model is the sum: constant + ν × tree 1 + ν × tree 2 + …
# Where does "gradient" come in?
Take the loss for one row, $L=\frac12(y-F)^2$, and ask how to change the <i>prediction</i> F to lower it. Differentiate with respect to F (chain rule, the inside gives −1): $\frac{\partial L}{\partial F}=-(y-F)$. We go against the slope, so the direction is:
$$ -\frac{\partial L}{\partial F}=y-F=\text{the residual}
So "fit the residuals" <i>is</i> gradient descent. The only difference is that we move the predictions rather than weights, and each step is a tree.
# Why that is so useful
Now you can use any loss. Just replace the residual with "minus the derivative of the loss", called the <b>pseudo-residual</b>:
$$ r_i=-\frac{\partial L(y_i,F)}{\partial F}
For yes/no problems with log loss it comes out as $r=y-p$, truth minus predicted probability. For absolute error it is just the sign, +1 or −1.
> y = 1 and p = 0.3: r = 0.7, push it up strongly. y = 1 and p = 0.95: r = 0.05, almost done.
# The settings that matter
<b>Learning rate</b> (0.01–0.3): smaller is usually better but needs more trees. <b>Number of trees:</b> unlike a random forest, too many <i>will</i> overfit, since later trees start chasing noise. Watch the validation error and stop when it no longer improves (early stopping). <b>Depth</b> (3–8): how many features can interact within one tree.
`);
W('svm',R`
Many lines can separate two groups. Which one is best? The one in the middle of the widest possible street between them, because then small changes in the data do not push points onto the wrong side.
Two points: (1, 1) with label −1 and (3, 3) with label +1.
# The border
As in logistic regression, calculate a score and look at its sign. The labels are +1 and −1 here (not 1 and 0), which will make the formulas shorter.
$$ f(x)=w\cdot x+b\qquad \text{predict}+1\text{ if }f(x)>0,\ \text{otherwise}-1
The border is where f(x) = 0. The arrow w stands at right angles to it.
# How far is a point from the border?
Walking along w is the fastest way to raise the score. One step of length 1 raises it by $\|w\|$. So to go from score f(x) to score 0, you need this many steps:
$$ \text{distance}=\frac{|w\cdot x+b|}{\|w\|}
> $w=(0.5,0.5)$, $b=-2$, point (3, 3): score $1.5+1.5-2=1$, $\|w\|=0.707$, distance $1/0.707=1.41$.
# Fix the scale
$2w,2b$ describes the same border as w, b, only with all the scores doubled. To get rid of this freedom, we agree that the closest points on either side have score exactly +1 and −1. The edges of the street are then $f=+1$ and $f=-1$, each at a distance of $\frac1{\|w\|}$ from the middle:
$$ \text{street width}=\frac2{\|w\|}
So <b>wide street = small w</b>.
# The problem to solve
Every point must be on its own side and outside the street. Multiplying the score by the label makes "correct" positive for both classes, so a single condition is enough:
$$ \text{minimise }\tfrac12\|w\|^2\quad\text{subject to}\quad y_i(w\cdot x_i+b)\ge1\ \text{ for all }i
We minimise $\frac12\|w\|^2$ rather than maximise $\frac2{\|w\|}$. It has the same answer but is a smooth bowl; the ½ only makes the derivative neat.
> By symmetry the border lies in the middle, at (2, 2), and w points from one point to the other: $w=(a,a)$. The scores must be: $3a+3a+b=1$ and $a+a+b=-1$. Subtract: $4a=2$, so $a=0.5$ and $b=-2$.
> Border: $0.5x_1+0.5x_2-2=0$, i.e. $x_1+x_2=4$. Width $=2/0.707=2.83$, which is exactly the distance between the two points.
# Real data is messy: allow some violations
Often no perfect street exists. Give each point a slack $\xi_i$ ("xi"), which says how far it breaks the rule, and make it pay a price C for that:
$$ \text{minimise }\tfrac12\|w\|^2+C\sum_i\xi_i\qquad \xi_i=\max\big(0,\ 1-y_i f(x_i)\big)
> Score 1.5 with label +1: slack 0, fine. Score 0.4: slack 0.6, right side but inside the street. Score −1: slack 2, on the wrong side.
Large C: hates mistakes, narrow street, may overfit. Small C: accepts some mistakes for a wide street.
# Support vectors
Points well outside the street have slack 0. Move them around, or delete them, and nothing changes. Only the points on the edge or inside the street determine the border. These are the <b>support vectors</b>.
# Curved borders: the kernel trick
Red points in the middle with blue ones around them: no straight line works. But add a third dimension, "distance from the centre squared", and a flat sheet separates them. The SVM calculation only ever uses <i>dot products</i> between points. So we never need the new coordinates; we only need a function K that tells us what the dot product there would be:
$$ K(a,b)=e^{-\gamma\|a-b\|^2}
This is the RBF kernel. It measures similarity: 1 for identical points, nearly 0 for distant ones. $\gamma$ sets how fast it falls. Too large, and each point sees only itself (overfitting).
> $\gamma=0.5$: distance 1 gives $e^{-0.5}=0.61$; distance 3 gives $e^{-4.5}=0.011$.
`);
W('classification-metrics',R`
"95% accurate" sounds great, until you learn that 95% of the emails are normal and the model never finds any spam. You need to know which kind of mistakes it makes. All the measures come from counting four numbers.
Example: 100 emails, of which 10 are spam. The model marks 12 as spam, and 8 of those really are.
# Four boxes
The second word says what the model said, the first says whether it was right.
<b>TP</b> (true positive): said spam, was spam. <b>FP</b> (false positive): said spam, was normal, a false alarm. <b>FN</b> (false negative): said normal, was spam, a miss. <b>TN</b> (true negative): said normal, was normal.
> TP = 8. FP = $12-8=4$. FN = $10-8=2$. TN = $100-8-4-2=86$.
# Accuracy: how many are right?
$$ \text{accuracy}=\frac{TP+TN}{\text{all}}
> $\frac{94}{100}=0.94$. But a model that always says "normal" gets 0.90 without doing anything. So with rare classes, accuracy hides the truth.
# Precision: can I believe an alarm?
Look only at what was <b>marked</b> as spam. How much of it was right?
$$ \text{precision}=\frac{TP}{TP+FP}
> $8/12=0.667$. One alarm in three is wrong. This matters when false alarms hurt, such as a lost job offer in the spam folder.
# Recall: how many did I find?
Look only at the <b>real</b> spam. How much of it did we catch?
$$ \text{recall}=\frac{TP}{TP+FN}
> $8/10=0.80$. We miss 20%. This matters when misses hurt, such as with cancer or fraud. It is also called sensitivity or true-positive rate.
An easy way to remember: the top is always TP. Precision divides by all <i>predicted</i> positives, recall by all <i>real</i> ones.
# They pull against each other
Mark everything as spam: recall 1, precision only 0.10. Mark just the single most obvious one: precision 1, recall 0.10. Moving the threshold trades one for the other.
# F1: one number for both
Why not the ordinary average? For the silly "mark everything" model it would be $\frac{1+0.1}2=0.55$, which sounds acceptable. The <b>harmonic mean</b> is pulled towards the smaller number:
$$ F_1=\frac{2PR}{P+R}
> Silly model: $\frac{2\times1\times0.1}{1.1}=0.18$. Bad, as it should be. Our model: $\frac{2\times0.667\times0.8}{1.467}=0.727$.
If misses are worse than false alarms, use $F_\beta=\frac{(1+\beta^2)PR}{\beta^2P+R}$. With $\beta=2$, recall counts twice as much.
# The other side: specificity
Of all the normal mails, how many were left in peace?
$$ \text{specificity}=\frac{TN}{TN+FP}\qquad \text{false-positive rate}=1-\text{specificity}
> $86/90=0.956$, so the false-positive rate is 0.044.
# More than two classes
Calculate precision and recall per class ("cat or not", "dog or not", …). <b>Macro</b> average: every class counts the same, so rare classes matter. <b>Weighted</b>: classes count by size.
> F1 of 0.95, 0.90 and 0.40 (the rare one): macro 0.75 shows the problem. Weighted by sizes 80, 15, 5: 0.915, which hides it.
`);
W('roc-auc',R`
Most models give a score, and you choose the threshold above which you say "yes". Instead of judging one threshold, the ROC curve shows them all. AUC then sums up in one number how well the model ranks positives above negatives.
Six people with scores: 0.9 (+), 0.8 (+), 0.7 (−), 0.6 (+), 0.4 (−), 0.2 (−). So 3 positives and 3 negatives.
# Two rates per threshold
Pick a threshold and say yes to everybody at or above it. Then ask two questions:
$$ TPR=\frac{\text{positives said yes to}}{\text{all positives}}\qquad FPR=\frac{\text{negatives said yes to}}{\text{all negatives}}
TPR is the good part (found), FPR the bad part (false alarms).
> Threshold 0.75: yes to 0.9 and 0.8. TPR $=2/3$, FPR $=0/3$.
# Slide the threshold down
Start so high that nobody gets a yes: both rates are 0, bottom left corner. Lower it one person at a time. A positive takes you a step <b>up</b>, a negative a step to the <b>right</b>. At the end everybody gets a yes: top right corner.
> 0.9(+): up. 0.8(+): up. 0.7(−): right. 0.6(+): up. 0.4(−): right. 0.2(−): right.
> Points (FPR, TPR): (0, 0), (0, ⅓), (0, ⅔), (⅓, ⅔), (⅓, 1), (⅔, 1), (1, 1).
A perfect model goes all the way up first, and then right. Random guessing goes along the diagonal.
# Area under the curve
Cut it into vertical strips and add width × height:
> Between 0 and ⅓ the height is ⅔: area $\frac13\times\frac23=0.222$. From ⅓ to 1 the height is 1: area 0.667. AUC = <b>0.889</b>.
1 is perfect, 0.5 is a coin flip, and below 0.5 means that the model is ranking the wrong way round. (If tied scores give a sloping piece, use the average of its two heights: the trapezium rule.)
# What does 0.889 mean?
There is a lovely second meaning. Take one random positive and one random negative. AUC is the chance that the positive has the higher score:
$$ AUC=\frac{\text{pairs in the right order}}{n_+\times n_-}
> There are $3\times3=9$ pairs. Only one is wrong: the negative at 0.7 beats the positive at 0.6. So $8/9=0.889$. Exactly the same!
Why are they equal? Every step to the right is a negative, and the height at that moment counts the positives already ranked above it. Adding the strips counts all the correct pairs. A tie counts as half.
# What it does not tell you
AUC looks only at the <i>order</i>. Scores of 0.9, 0.8 and scores of 0.09, 0.08 give the same AUC, so it says nothing about whether "0.9" really means 90%. You also still have to choose a threshold for real use.
# When positives are very rare
> 10 frauds among 10,000. FPR = 0.01 looks tiny, but it is 100 false alarms. If you find 9 frauds, precision is only $9/109=8\%$.
FPR divides by the huge number of negatives and so hides this. In such cases also look at the <b>precision–recall curve</b>.
`);
W('regression-metrics',R`
The model predicts numbers; how far off is it? There are several ways to average the errors, and they answer different questions.
Real values y = 100, 200, 300, 400. Predictions 110, 190, 310, 360.
# The errors
$$ e_i=y_i-\hat y_i
> $-10,\ 10,\ -10,\ 40$. Positive means that the prediction was too low.
# MAE: the average miss
Drop the signs and take the average. It is the easiest to explain to your boss.
$$ \text{MAE}=\frac1n\sum|e_i|
> $\frac{10+10+10+40}4=17.5$. "On average we are 17.5 off."
# MSE: punish big misses
Square before averaging. An error of 40 counts not 4 times but 16 times as much as one of 10.
$$ \text{MSE}=\frac1n\sum e_i^2
> $\frac{100+100+100+1600}4=475$. One bad prediction causes 84% of it.
# RMSE: back to normal units
MSE is in squared units (square rupees). The square root brings it back:
$$ \text{RMSE}=\sqrt{\text{MSE}}
> $\sqrt{475}=21.8$.
RMSE is never smaller than MAE. They are equal only if all the errors have the same size. So the gap is a hint: a big gap means that a few predictions are really bad.
> Here 21.8 against 17.5: the 40 is showing.
# R²: compared with doing nothing clever
Is 21.8 good? It depends on how much y varies. So compare with the simplest prediction, the average for everybody:
$$ R^2=1-\frac{\sum e_i^2}{\sum(y_i-\bar y)^2}
> $\bar y=250$. Bottom: $150^2+50^2+50^2+150^2=50000$. Top: 1900. $R^2=1-0.038=0.962$.
1 = perfect, 0 = no better than the average, negative = worse than the average (this can happen on test data!).
# MAPE: in percent
$$ \text{MAPE}=\frac{100\%}n\sum\Big|\frac{e_i}{y_i}\Big|
> $\frac{10\%+5\%+3.3\%+10\%}4=7.1\%$.
Easy to understand, but it breaks down at y = 0 (division by zero). And it is unfair: a prediction that is too low can be at most 100% off, while one that is too high can be 500% off. So it rewards models that guess low.
# RMSLE: for values of very different size
Take logs first, then do RMSE. A difference of logs is a <b>ratio</b>, so "twice as much" counts the same for small and large values:
$$ \text{RMSLE}=\sqrt{\frac1n\sum\big(\ln(1+\hat y_i)-\ln(1+y_i)\big)^2}
> 100 instead of 50 and 10,000 instead of 5,000 both give about 0.69.
# Which should I use?
MAE if every unit of error costs the same. RMSE if big misses are especially bad. MAPE or RMSLE if relative error matters. $R^2$ to describe the fit. Always compare with a simple baseline too.
`);
W('hyperparameter-tuning',R`
A model learns its weights by itself. But some settings you must choose beforehand: tree depth, learning rate, k. Those are hyperparameters. Tuning means trying values in a clever way and judging them fairly.
# Two different kinds of "learning"
Weights: found by minimising the <b>training</b> error. Hyperparameters: they cannot be chosen that way, because the training error always prefers the most flexible model (unlimited depth, no penalty). So judge them on data that was not used for training, by cross-validation:
$$ \lambda^*=\arg\min_\lambda\ \text{CV}(\lambda)
Read: "$\lambda^*$ is the setting for which the CV error is smallest". ($\arg\min$ asks <i>where</i> the minimum is, not how low it is.)
> Depth 2: CV error 0.20. Depth 5: 0.14. Depth 10: 0.19. So $\lambda^*=5$.
# Grid search: try every combination
$$ \text{number of trainings}=(\text{values}_1\times\text{values}_2\times\dots)\times K
> 4 learning rates × 5 depths × 3 sample sizes = 60 combinations. With 5 folds: 300 trainings. At one minute each, that is 5 hours. One more setting with 4 values: 20 hours.
# Random search: usually better value
Choose combinations at random. Why is that better? Often only one or two settings really matter. A 3 × 3 grid tests just 3 different learning rates in 9 trials, while 9 random trials test 9 different ones.
# How many random trials are enough?
We are satisfied with a combination among the best 5%. One random trial misses it with probability 0.95. N independent trials all miss with probability $0.95^N$. So:
$$ P(\text{at least one hit})=1-(1-q)^N
> q = 0.05: N = 10 gives 0.40, N = 30 gives 0.79, <b>N = 60 gives 0.954</b>.
Remarkable: 60 is enough no matter how many settings there are. (But "top 5% of what you search" helps only if your ranges make sense.)
To find N yourself: $0.95^N=0.05$, take logs, $N=\frac{\ln0.05}{\ln0.95}=58.4$.
# Bayesian optimisation: learn from earlier trials
After some trials, fit a simple model that guesses the CV error for untested settings, together with its uncertainty. Then try the place that looks most promising: either a good guess, or a place we know very little about. Useful when a single training takes hours. Tools: Optuna, Hyperopt.
# Search on a log scale
For a learning rate, going from 0.001 to 0.002 is a big change (double), while from 0.1 to 0.101 is nothing. So step by <i>factors</i>: 0.001, 0.01, 0.1. For random search, draw the exponent: $\lambda=10^u$ with u random between −4 and 0.
> Drawing evenly from 0.0001 to 1 directly would put 90% of the trials above 0.1.
# The winner looks better than it is
Take 100 useless models with random scores around 0.50. The best of them may show 0.60, by pure luck. Choosing the maximum always picks up some luck. So report the score from a test set that played no part in the choice. With little data use <b>nested CV</b>: an inner loop for choosing, an outer one for judging.
`);
W('class-imbalance',R`
99 of 100 transactions are honest. A lazy model that always says "honest" is 99% accurate and catches no fraud. We have to make the rare class count, and judge the model in a way that shows it.
Example: n = 1000 rows, 900 "no" and 100 "yes".
# Know the baseline
Always guessing the common class gives an accuracy equal to its share. Everything must be compared with that.
> Baseline 0.90. A model with 0.91 is barely better than doing nothing.
# Why does the model ignore the rare class?
The loss is an average over all rows. The 900 "no" rows make up 90% of it, so the cheapest way to lower it is to get those right.
# Fix 1: class weights
Let every mistake on a rare row count more. We want each class to have the same total weight. With K classes and n rows, each class should get $n/K$ in total. Share that among its $n_c$ rows:
$$ w_c=\frac n{K\cdot n_c}
> "no": $\frac{1000}{2\times900}=0.556$. "yes": $\frac{1000}{2\times100}=5$. Totals: $900\times0.556=500$ and $100\times5=500$. Equal!
> So missing one "yes" now costs 9 times as much as misjudging one "no".
In the loss, each row is simply multiplied by the weight of its true class:
$$ L=-\frac1n\sum_iw_{y_i}\log p_{i,y_i}
Here $p_{i,y_i}$ is the probability that the model gave to the correct class of row i.
# Fix 2: change the data
<b>Undersampling:</b> throw away common rows. Fast, but you lose information. <b>Oversampling:</b> repeat rare rows. Nothing is lost, but the model may learn those few rows by heart.
<b>SMOTE</b> invents new rare points between two existing ones. Take a rare point $x_i$ and a rare neighbour $x_{nn}$, and go a random fraction u of the way towards it:
$$ x_{new}=x_i+u\,(x_{nn}-x_i)\qquad 0\le u\le1
> $x_i=(2,4)$, $x_{nn}=(4,8)$, u = 0.25: $(2+0.5,\ 4+1)=(2.5,\ 5)$.
# Only change the training data
If you oversample <i>before</i> splitting, copies of the same row land in both training and test. The model then recognises them, and the score is a fantasy. Split first, then resample only the training folds. The test data must keep its real proportions.
# Fix 3: move the threshold
Often the simplest and the best. The model gives a probability, and nobody forces you to cut at 0.5. If a miss costs $C_{FN}$ and a false alarm $C_{FP}$, compare the expected costs. Saying "no" costs on average $p\,C_{FN}$, saying "yes" costs $(1-p)\,C_{FP}$. Say yes when that is cheaper; solving for p gives:
$$ p>\frac{C_{FP}}{C_{FP}+C_{FN}}
> A missed fraud costs 900, a false alarm 100: threshold $\frac{100}{1000}=0.1$. (This needs honest probabilities, and both weights and resampling distort them.)
# Judge it properly
Use precision, recall, F1 and the area under the precision–recall curve, for the rare class. Never accuracy alone.
> Finds 70 of the 100 "yes" with 60 false alarms: recall 0.70, precision $70/130=0.54$, F1 0.61. Accuracy $\frac{70+840}{1000}=0.91$ would have told you nothing.
`);
