W('probability-basics',R`
Probability is careful counting: out of everything that could happen, what fraction is the thing I care about? The rules below only stop you from counting something twice or forgetting something.
We roll two dice throughout.
# List everything that can happen
The set of all possible outcomes is the <b>sample space</b>, written $\Omega$ ("omega"). An <b>event</b> is just some of those outcomes, the ones you are interested in.
> Die 1 has 6 results, and for each of them die 2 has 6, so $\Omega$ has $6\times6=36$ pairs. The event "sum is 7" is {(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)}.
# Count and divide
If every outcome is equally likely, the probability is the wanted ones divided by all of them. Bars around a set mean "how many are in it".
$$ P(A)=\frac{|A|}{|\Omega|}=\frac{\text{wanted}}{\text{all}}
> P(sum is 7) $=6/36=1/6\approx0.167$.
# The basic limits
The wanted ones can be none (probability 0, impossible) or all (probability 1, certain), never less or more. So $0\le P(A)\le1$ always. If your answer is 1.3, you made a mistake.
# "Not A": the complement
Either A happens or it does not, and together that is everything, so the two probabilities add to 1:
$$ P(\text{not }A)=1-P(A)
This is a life-saver for "at least one" questions, where the direct count has many cases but the opposite ("none") has just one.
> P(at least one six): the opposite is "no six at all" $=\frac56\times\frac56=\frac{25}{36}$. So the answer is $1-\frac{25}{36}=\frac{11}{36}\approx0.306$.
# "A or B": add, then remove the double count
$A\cup B$ means A or B or both. $A\cap B$ means both at once. If you simply add P(A) and P(B), the outcomes that lie in both are counted twice. Subtract them once:
$$ P(A\cup B)=P(A)+P(B)-P(A\cap B)
> A = "first die is 6" (6/36), B = "second die is 6" (6/36), both = only (6,6) (1/36). $\frac{6+6-1}{36}=\frac{11}{36}$. Same answer as above, by another road.
# "A and B": multiply
For both to happen, A must happen first. Then, <i>within that smaller world</i>, B must happen. $P(B\mid A)$ is read "probability of B given A".
$$ P(A\cap B)=P(A)\times P(B\mid A)
> Two aces from a pack without putting the first back: $\frac4{52}\times\frac3{51}=\frac1{221}\approx0.0045$. The second factor is 3/51 because one ace is gone.
# Independent events
If A tells you nothing about B, then $P(B\mid A)=P(B)$ and the rule becomes simply:
$$ P(A\cap B)=P(A)\times P(B)
Dice do not remember, so rolls are independent. Cards drawn without replacement are not. Always ask yourself this before multiplying.
`);
W('bayes-theorem',R`
We often know a probability in one direction ("if you are ill, the test is positive 90% of the time") but need the other direction ("the test is positive, am I ill?"). Bayes' theorem flips it round, and the answer is often surprising.
Example: 1% of people have a disease. The test catches 90% of ill people, but also gives a false alarm to 5% of healthy people. You test positive.
# What "given" means
"Given B" means: throw away every case where B did not happen, and look only at what is left. Among those, what fraction also has A?
$$ P(A\mid B)=\frac{P(A\cap B)}{P(B)}
The top is "both happened" and the bottom is the new, smaller world.
# Solve it first by counting people
Before any formula, imagine 10,000 people.
> 1% are ill: 100 people. Of them 90% test positive: <b>90</b>.
> 9,900 are healthy. Of them 5% get a false alarm: <b>495</b>.
> Total positives: $90+495=585$. The ill ones among them: $90/585=0.154$.
Only 15%! There are so many healthy people that even a small false-alarm rate produces more false positives than true ones.
# Now derive the formula
Multiply the definition by P(B) and you get $P(A\cap B)=P(A\mid B)\,P(B)$. But "A and B" is the same as "B and A", so equally $P(A\cap B)=P(B\mid A)\,P(A)$. Two expressions for the same thing must be equal:
$$ P(A\mid B)\,P(B)=P(B\mid A)\,P(A)
Divide both sides by P(B):
$$ P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}
That is Bayes' theorem. It is only the "and" rule written in two ways.
# Where do I get the bottom part?
P(B) is the chance of a positive test for anybody. There are two ways to be positive: ill and positive, or healthy and positive. Add them. ($A^c$ means "not A".)
$$ P(B)=P(B\mid A)P(A)+P(B\mid A^c)P(A^c)
> $0.9\times0.01+0.05\times0.99=0.009+0.0495=0.0585$. This matches 585 out of 10,000.
# Put it together
> $P(\text{ill}\mid+)=\frac{0.9\times0.01}{0.0585}=\frac{0.009}{0.0585}=0.154$. Same as the counting.
# The names used in books
<b>Prior</b> P(A): what you believed before the evidence (1%). <b>Likelihood</b> $P(B\mid A)$: how well A explains the evidence (90%). <b>Evidence</b> P(B): how common the evidence is overall. <b>Posterior</b> $P(A\mid B)$: your updated belief (15%).
Read it as: new belief = old belief × how well it explains the evidence, rescaled.
# The quick way: odds
Odds are "for" against "against". Update them with a single multiplication:
$$ \text{new odds}=\text{old odds}\times\frac{P(B\mid A)}{P(B\mid A^c)}
> Old odds 1 : 99. The evidence is $0.9/0.05=18$ times likelier if ill. New odds $18:99$, and $18/(18+99)=0.154$. A second positive test (if independent) multiplies by 18 again: 324 : 99, about 77%.
`);
W('random-variables',R`
A random variable is a number whose value depends on chance, like a dice roll. We want two summaries of it: where is it on average (expectation), and how much does it jump around that average (variance).
We use a small game: you win 0 with chance 0.5, 10 with chance 0.3, and 20 with chance 0.2.
# Write down the distribution
List each possible value with its probability. We write $P(X=x)$: capital X is the random quantity, small x is a particular value. All the probabilities must add to 1.
> $0.5+0.3+0.2=1$. Good.
# The average, worked out from first principles
Play 100 times. You would expect about 50 zeros, 30 tens and 20 twenties.
> Total winnings: $50\times0+30\times10+20\times20=700$. Per game: $700/100=7$.
Dividing 50, 30 and 20 by 100 just gives back the probabilities, so we can skip the 100 games:
$$ E[X]=\sum_x x\cdot P(X=x)
In words: each value times its probability, added up. It is also written $\mu$ ("mu").
> $0(0.5)+10(0.3)+20(0.2)=0+3+4=7$. You never actually win 7; it is the long-run average.
# How spread out is it?
Look at the distance of each value from the average, $x-\mu$. These would cancel out (some plus, some minus), so square them first. Then take their average, again weighted by probability:
$$ \text{Var}(X)=E\big[(X-\mu)^2\big]=\sum_x(x-\mu)^2\,P(X=x)
> $(0-7)^2(0.5)+(10-7)^2(0.3)+(20-7)^2(0.2)=24.5+2.7+33.8=61$.
# A shortcut for variance
Multiply out the square: $(X-\mu)^2=X^2-2\mu X+\mu^2$. Take the average of each piece. Since $\mu$ is a fixed number, the middle becomes $-2\mu\cdot\mu$:
$$ \text{Var}(X)=E[X^2]-2\mu^2+\mu^2=E[X^2]-\mu^2
"Average of the squares minus the square of the average."
> $E[X^2]=0+100(0.3)+400(0.2)=110$. Then $110-49=61$. Same.
# Standard deviation
Variance is in squared units ("square rupees"), which nobody can picture. The square root brings us back: $\sigma=\sqrt{\text{Var}(X)}$.
> $\sqrt{61}\approx7.8$. A typical result is about 7.8 away from 7.
# What if I rescale the game?
Suppose every prize is multiplied by a and you get a bonus b. The average is stretched and shifted in the same way. The spread is stretched, but a bonus moves everything together and so changes no distances. Because distances are squared, the a becomes $a^2$:
$$ E[aX+b]=aE[X]+b\qquad \text{Var}(aX+b)=a^2\,\text{Var}(X)
> Double prizes plus 5: average $2(7)+5=19$, variance $4\times61=244$, SD 15.6 (exactly doubled).
# Adding two random variables
Averages always add: $E[X+Y]=E[X]+E[Y]$. Variances add only when X and Y are <b>independent</b>. If they move together, their swings pile up; if they move oppositely, they cancel.
> Two independent games: average 14, variance 122, SD $\sqrt{122}\approx11.0$. Not 15.6! Playing twice is steadier than playing once for double prizes. That is diversification.
`);
W('binomial',R`
Repeat the same yes/no experiment n times. How likely is it to get exactly k yeses? The answer has two parts: how likely is one particular order, and how many orders are there?
Example: a player scores each penalty with chance $p=0.7$ and takes $n=4$. What is the chance of exactly $k=3$ goals?
# One single try
A single yes/no try is called a <b>Bernoulli</b> trial: success with probability p, failure with probability $1-p$. Count a success as 1 and a failure as 0.
> Goal 0.7, miss 0.3.
# One particular order
Take one specific story: goal, goal, goal, miss. The tries are independent, so multiply.
$$ P(\text{one specific order})=p^k(1-p)^{n-k}
There is one p for each of the k successes and one $(1-p)$ for each of the $n-k$ failures. The order does not change the product.
> $0.7\times0.7\times0.7\times0.3=0.343\times0.3=0.1029$.
# How many orders are there?
The miss could come 1st, 2nd, 3rd or 4th, so there are 4 different stories with 3 goals. In general, the number of ways to choose which k of the n tries are successes is "n choose k":
$$ \binom nk=\frac{n!}{k!\,(n-k)!}\qquad\text{where } n!=n\times(n-1)\times\dots\times1
Why does it look like that? $n!$ counts all arrangements of n different things. But swapping two goals changes nothing, so we divide by $k!$, and in the same way by $(n-k)!$ for the misses.
> $\binom43=\frac{24}{6\times1}=4$.
# Multiply the two parts
$$ P(X=k)=\underbrace{\binom nk}_{\text{how many orders}}\ \underbrace{p^k(1-p)^{n-k}}_{\text{chance of each}}
> $4\times0.1029=0.4116$. About 41%.
# Average number of successes
Each try contributes p on average (it is 1 with chance p, otherwise 0). Averages add, so n tries give:
$$ E[X]=np
> $4\times0.7=2.8$ goals on average.
# Spread
For one try, use "average of squares minus square of average". Since $1^2=1$ and $0^2=0$, the average of the squares is also p. So the variance is $p-p^2=p(1-p)$. The tries are independent, so variances add:
$$ \text{Var}(X)=np(1-p)
> $4\times0.7\times0.3=0.84$, SD $\approx0.92$ goals.
# When n is large
The bars form a bell shape, so you may use a normal distribution with the same mean and variance: $X\approx\mathcal N(np,\ np(1-p))$. It works well when both $np$ and $n(1-p)$ are at least about 10.
> 1000 fair coin flips: mean 500, variance 250, SD 15.8. So about 95% of the time you get between 469 and 531 heads.
`);
W('poisson',R`
The Poisson distribution counts how often something happens in a fixed window, when you know only the average rate: calls per hour, typos per page, goals per match. It is the binomial with a huge number of tiny chances.
Example: a shop gets on average $\lambda=3$ customers per hour. How likely are exactly $k=2$?
# Cut the hour into tiny slots
Divide the hour into n tiny slots, so short that at most one customer fits in each. Now it is a yes/no question for each slot. To get 3 customers on average we need $np=3$, so each slot has probability $p=\lambda/n$.
> With one slot per second: $n=3600$ and $p=3/3600=0.00083$.
# Write the binomial
$$ P(X=k)=\binom nk\Big(\frac\lambda n\Big)^k\Big(1-\frac\lambda n\Big)^{n-k}
Now let n grow without limit (infinitely thin slots) and see what each piece becomes.
# Piece 1: counting the orders
$\binom nk=\frac{n(n-1)\cdots(n-k+1)}{k!}$. The top has k factors, all almost equal to n when n is enormous, so it is about $n^k$. Multiply by $(\lambda/n)^k=\lambda^k/n^k$ and the $n^k$ cancels. What stays is $\frac{\lambda^k}{k!}$.
# Piece 2: all the empty slots
$(1-\frac\lambda n)^{n}$ is the chance that nothing happens in any slot. As n grows, this settles on a famous number: $e^{-\lambda}$. (It is one of the definitions of e.)
> Try it for $\lambda=3$: n = 100 gives 0.0476, n = 10,000 gives 0.04976, and $e^{-3}=0.04979$.
# Put the pieces together
$$ P(X=k)=\frac{\lambda^k\,e^{-\lambda}}{k!}
> $P(X=2)=\frac{3^2\times0.0498}{2}=\frac{0.448}2=0.224$. About 22%.
> $P(X=0)=e^{-3}=0.05$: one hour in twenty is empty.
# Mean and variance are the same
The binomial mean is $np=\lambda$. Its variance is $np(1-p)$, and since p is almost 0, the factor $(1-p)$ is almost 1, leaving $\lambda$ again.
$$ E[X]=\lambda\qquad\text{Var}(X)=\lambda
This is also a test for real data. If the variance of your counts is much bigger than their mean ("overdispersion"), Poisson does not fit, and a negative binomial is better.
# Changing the window
The rate grows with the window. Rescale $\lambda$ first, then use the formula.
> For 2 hours $\lambda=6$, and $P(X=2)=\frac{36\times0.00248}2=0.0446$. For 20 minutes $\lambda=1$.
`);
W('normal-distribution',R`
Heights, measurement errors, exam scores: many things pile up around an average and get rarer on both sides. The formula of this bell looks frightening, but every piece has a simple job. In practice you convert to z-scores and read a table.
Example: heights with mean $\mu=170$ cm and standard deviation $\sigma=10$ cm.
# Build the bell shape
We want a curve that is highest at the mean and falls off equally on both sides. The distance from the mean is $x-\mu$. Square it, so left and right count the same. Put a minus sign on it and use it as a power of e: at the centre $e^0=1$, the highest value, and further out it quickly drops towards 0.
$$ e^{-(x-\mu)^2}
# Make the width adjustable
Ten centimetres is a lot for some things and nothing for others. So measure distance in units of $\sigma$: use $\frac{x-\mu}\sigma$. The ½ is there so that $\sigma$ comes out as exactly the standard deviation.
$$ e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}
# Make the total area 1
The area under a density must be 1 (100%). The area under the curve above works out to $\sigma\sqrt{2\pi}$, so divide by that number:
$$ f(x)=\frac1{\sigma\sqrt{2\pi}}\ e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}
So the scary fraction in front is only "make it add to 1".
> At x = 170: $f=\frac1{10\times2.507}=0.0399$. This is a height of the curve, not a probability. Probabilities are areas.
# The z-score: one table for everything
Every normal curve is the same bell, only shifted and stretched. Undo the shift (subtract $\mu$) and the stretch (divide by $\sigma$):
$$ z=\frac{x-\mu}\sigma
z says "how many standard deviations above the average". Then a single table, for mean 0 and SD 1, is enough for all questions.
> Someone 185 cm tall: $z=(185-170)/10=1.5$, that is 1.5 SDs above average.
# From z to a probability
$\Phi(z)$ ("phi") is the area to the left of z, the fraction of people below. There is no simple formula for it, so we use a table or software. For the area on the right take $1-\Phi(z)$. Because the bell is symmetric, $\Phi(-z)=1-\Phi(z)$.
> $\Phi(1.5)=0.933$. So 93.3% are shorter than 185 cm and 6.7% are taller.
# Between two values
Area between = area left of the upper value − area left of the lower value.
$$ P(a<X<b)=\Phi\Big(\frac{b-\mu}\sigma\Big)-\Phi\Big(\frac{a-\mu}\sigma\Big)
> Between 160 and 180: z from −1 to 1: $0.841-0.159=0.683$. That is the famous 68% rule. Two SDs hold about 95% and three about 99.7%.
# Going backwards: percentiles
"How tall are the top 5%?" Find the z with 95% below it (1.645 from the table), then undo the standardising by solving $z=\frac{x-\mu}\sigma$ for x:
$$ x=\mu+z\,\sigma
> $170+1.645\times10=186.5$ cm.
# Adding normals
The sum of two independent normal variables is again normal. Means add and <b>variances</b> add (not SDs).
> Two people stacked: mean 340, variance $100+100=200$, SD $\sqrt{200}\approx14.1$, not 20.
`);
W('exponential-uniform',R`
Two simple distributions for continuous things. Uniform: every value in a range is equally likely. Exponential: how long do I wait until the next random event? For both, a probability is an area under the density.
# Uniform: find the height
Suppose X can be anywhere from a to b with no favourites. Then the density is flat: a rectangle of width $b-a$. Its area must be 1, so height × width = 1, and:
$$ f(x)=\frac1{b-a}
> A bus comes at any moment within 20 minutes: height $=1/20=0.05$.
# Uniform: probabilities, mean, variance
The chance of landing between c and d is a smaller rectangle, so it is just "wanted length ÷ total length". The mean is the midpoint.
$$ P(c<X<d)=\frac{d-c}{b-a}\qquad E[X]=\frac{a+b}2\qquad \text{Var}(X)=\frac{(b-a)^2}{12}
The 12 comes from an integral. For a range from 0 to 1: $E[X^2]=\int_0^1x^2dx=\frac13$, and $\frac13-\left(\frac12\right)^2=\frac1{12}$. A range that is $(b-a)$ times wider multiplies variance by $(b-a)^2$.
> P(wait between 5 and 10 min) $=5/20=0.25$. Mean 10 minutes. Variance $400/12=33.3$, SD 5.8.
# Exponential: start from Poisson
Events arrive at random at an average rate of $\lambda$ per minute. What is the chance you wait longer than t minutes? It means "zero events in t minutes". The Poisson average for t minutes is $\lambda t$, and its probability of zero is:
$$ P(T>t)=e^{-\lambda t}
So the chance of still waiting shrinks by the same factor every minute.
> Calls come at 0.5 per minute. P(wait more than 3 min) $=e^{-1.5}=0.223$.
# Get the CDF and the density
"At most t" is the opposite of "more than t". This is called the CDF, $F(t)$. The density is how fast the CDF grows, that is, its derivative (chain rule: the inside $-\lambda t$ gives $-\lambda$):
$$ F(t)=1-e^{-\lambda t}\qquad f(t)=F'(t)=\lambda e^{-\lambda t}
> P(wait at most 3 min) $=1-0.223=0.777$.
# Mean and median
If 0.5 calls come per minute, it is natural that you wait 2 minutes on average. The integral confirms it:
$$ E[T]=\int_0^\infty t\,\lambda e^{-\lambda t}\,dt=\frac1\lambda
The median is the time by which half the waits are over. Set $e^{-\lambda t}=0.5$ and take ln of both sides: $-\lambda t=\ln0.5=-\ln2$, so $t=\frac{\ln2}\lambda$.
> Mean 2 min, median $0.693/0.5=1.39$ min. The median is smaller because a few very long waits pull the mean up. The SD is also $1/\lambda=2$.
# It has no memory
You have already waited s minutes. What is the chance of waiting t <i>more</i>? Use the "given" formula. (Having waited more than s + t includes having waited more than s.)
$$ P(T>s+t\mid T>s)=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}
The s cancelled! The time already waited does not matter. Fine for random calls; wrong for things that wear out, like tyres.
> After waiting 10 minutes with no call, the chance of 3 more minutes is still 0.223.
`);
W('multivariate-normal',R`
One bell curve describes height. But height and weight belong together: tall people tend to weigh more. The multivariate normal is a bell-shaped <i>hill</i> over several variables at once, and it remembers how they move together.
Example: height x with mean 170, SD 10. Weight y with mean 65, SD 8. Correlation $\rho=0.6$.
# Where is the hill? The mean vector
One mean per variable, collected in a list: $\mu=(170,65)$. That is the position of the peak.
# What shape is the hill? The covariance matrix
On the diagonal are the variances (SD squared), which say how wide the hill is in each direction. Off the diagonal is the covariance, which says how the two move together:
$$ \text{cov}(x,y)=\rho\,\sigma_x\sigma_y\qquad \Sigma=\begin{bmatrix}\sigma_x^2&\text{cov}\\ \text{cov}&\sigma_y^2\end{bmatrix}
> $\text{cov}=0.6\times10\times8=48$, so $\Sigma=\begin{bmatrix}100&48\\48&64\end{bmatrix}$.
Here $\Sigma$ is the name of a matrix, not a summation sign. Unlucky, but standard.
# Distance that respects the shape
In one dimension the bell uses $\left(\frac{x-\mu}\sigma\right)^2$, the squared number of SDs. We need the same with many variables. "Dividing by the variance" becomes "multiplying by the inverse matrix":
$$ d^2=(x-\mu)^T\,\Sigma^{-1}\,(x-\mu)
This is the squared <b>Mahalanobis distance</b>. Read it as "how many SDs away, taking into account that the variables are linked".
> For two variables it can be written with z-scores: $d^2=\frac{z_x^2-2\rho z_xz_y+z_y^2}{1-\rho^2}$.
> Tall and heavy (180, 73): both z = 1, so $d^2=\frac{1-1.2+1}{0.64}=1.25$. Tall but light (180, 57): z = 1 and −1, so $d^2=\frac{1+1.2+1}{0.64}=5$. Equally far on each axis alone, but the second person is far more unusual.
# The density formula
Same recipe as in one dimension: e to the power of −½ distance², divided by whatever makes the total 1.
$$ f(x)=\frac1{(2\pi)^{d/2}\,|\Sigma|^{1/2}}\ \exp\Big(-\tfrac12(x-\mu)^T\Sigma^{-1}(x-\mu)\Big)
In the bottom, d is the number of variables, and $|\Sigma|$ is the determinant, which measures how spread out the hill is overall. Put d = 1 and you get back the ordinary bell curve.
# Why the contours are ellipses
Points of equal density have equal $d^2$. If there is no correlation and the SDs are equal, they form circles. Different SDs stretch the circle, and correlation tilts it.
# Knowing one variable helps with the other
If I tell you someone's height, your guess for weight improves. The new average shifts, and the spread gets smaller:
$$ \text{mean of }y\text{ given }x=\mu_y+\rho\frac{\sigma_y}{\sigma_x}(x-\mu_x)\qquad \text{variance}=\sigma_y^2(1-\rho^2)
In words: x is some number of SDs above its mean, so expect y to be $\rho$ times that many SDs above its own. That is a regression line!
> Height 180 (one SD above): expected weight $65+0.6\times\frac8{10}\times10=69.8$ kg. Variance $64\times0.64=41$, SD 6.4 instead of 8.
`);
W('law-of-large-numbers',R`
Flip a coin 10 times and you may get 7 heads. Flip it 10,000 times and you will be very near 50%. The maths shows <i>why</i> averages settle down, and how fast.
Example: a die. Its mean is $\mu=3.5$ and its variance is $\sigma^2=2.917$, so $\sigma=1.708$.
# Name the average
Roll n times and call the results $X_1,X_2,\dots,X_n$. Their average is itself random, because another set of rolls would give another average.
$$ \bar X_n=\frac{X_1+X_2+\dots+X_n}n
# It is centred in the right place
Averages of sums add up. Each roll has mean $\mu$, and there are n of them, so the sum has mean $n\mu$. Divide by n:
$$ E[\bar X_n]=\frac{n\mu}n=\mu
So the sample average has no tendency to be too high or too low. We call it <b>unbiased</b>.
# Its spread gets smaller
Independent rolls: variances add, so the sum has variance $n\sigma^2$. Now divide by n. Remember that dividing a variable by n divides its variance by $n^2$:
$$ \text{Var}(\bar X_n)=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}n
This is the key line. The n on top (more rolls, more total noise) loses against the $n^2$ below. High and low rolls cancel each other.
# Standard error
Take the square root to get a typical distance between your average and the truth:
$$ \text{SE}=\frac\sigma{\sqrt n}
> n = 10: $1.708/3.16=0.54$
> n = 1000: $1.708/31.6=0.054$
> n = 100,000: 0.0054
Because of the square root, you need <b>4 times</b> the data to halve the error, and 100 times for one more decimal place.
# Turn "small spread" into a guarantee
Chebyshev's inequality says that a variable with small variance rarely strays far. For any distance $\varepsilon$ ("epsilon") that you choose:
$$ P\big(|\bar X_n-\mu|\ge\varepsilon\big)\le\frac{\text{Var}(\bar X_n)}{\varepsilon^2}=\frac{\sigma^2}{n\,\varepsilon^2}
Read the left side as "the chance that the average is off by $\varepsilon$ or more".
> Off by 0.1 or more with n = 1000: at most $\frac{2.917}{1000\times0.01}=0.29$. With n = 100,000: at most 0.0029.
However small you choose $\varepsilon$, the right side goes to 0 as n grows. That is the law of large numbers.
# What it does not say
After five heads in a row, tails is <i>not</i> "due". The coin has no memory. Early luck is not corrected; it is just drowned out by thousands of later flips.
`);
W('central-limit-theorem',R`
Take almost any random thing, even a very lopsided one, and add up or average many of them. The result follows a bell curve. This is why the normal distribution is everywhere, and why most statistical tests work.
Example: waiting times with mean $\mu=10$ minutes and SD $\sigma=8$, strongly skewed. We average $n=64$ of them.
# Why should a bell appear?
Roll one die: all six results are equally likely, flat. Roll two and add: a 7 can be made in 6 ways, a 2 in only 1 way. The middle values can be made in far more ways than the extreme ones. With many dice this effect becomes a smooth bell. Extreme totals need <i>everything</i> to go the same way, which is rare.
# What we already know
From the law of large numbers, the average of n values has:
$$ \text{mean}=\mu\qquad \text{SD}=\frac\sigma{\sqrt n}\ \ (\text{the standard error})
> Mean 10, standard error $8/\sqrt{64}=8/8=1$ minute.
# What the theorem adds
The CLT adds the <b>shape</b>: the average is approximately normal.
$$ \bar X_n\approx\mathcal N\Big(\mu,\ \frac{\sigma^2}n\Big)
The symbol $\mathcal N(\text{mean},\text{variance})$ is short for "a normal distribution with this mean and this variance".
The single waiting times stay skewed forever. It is only their <i>average</i> that becomes normal.
# Turn it into a z-score
As with any normal, subtract the mean and divide by the SD. But here the SD of the average is the standard error, not $\sigma$. Forgetting the $\sqrt n$ is the most common exam mistake.
$$ Z=\frac{\bar X_n-\mu}{\sigma/\sqrt n}
> Chance that the average wait is above 12: $z=\frac{12-10}{1}=2$. From the table, the area to the right of 2 is 0.0228, about 2.3%.
> Compare one single customer: 12 is only $2/8=0.25$ SDs above the mean. Not unusual at all.
# The same for totals
A total is n times the average. Its mean is $n\mu$ and its variance is $n\sigma^2$, so its SD is $\sigma\sqrt n$.
> Total wait of 64 customers: mean 640, SD $8\times8=64$ minutes.
# How large must n be?
A common rule is $n\ge30$. If the data is nearly symmetric, 10 is enough. If it is extremely skewed, you may need hundreds. It also fails for distributions with infinite variance, where a single value can dominate everything.
# Percentages are averages too
Code yes as 1 and no as 0. Then the share of yes answers is just the average, and one answer has variance $p(1-p)$. So:
$$ \hat p\approx\mathcal N\Big(p,\ \frac{p(1-p)}n\Big)
> Poll 1000 people when the true support is 50%: SE $=\sqrt{0.25/1000}=0.0158$. So polls are typically off by ±3 percentage points (2 SEs).
`);
W('entropy',R`
Entropy measures uncertainty: how surprised will I be, on average, when I see the outcome? A two-headed coin holds no surprise. A fair coin holds the maximum. The training loss of every classifier comes from this idea.
Example: weather with P(sun) = 0.5, P(cloud) = 0.25, P(rain) = 0.25.
# Measure the surprise of one outcome
We want a number that is 0 for something certain (p = 1) and large for something rare. We also want surprises of independent events to <b>add</b>, while their probabilities <b>multiply</b>. The function that turns multiplying into adding is the logarithm:
$$ \text{surprise}=-\log_2 p=\log_2\frac1p
The minus is needed because logs of numbers below 1 are negative. With base 2 the unit is called a <b>bit</b>: the number of yes/no questions needed.
> Sun: $-\log_2 0.5=1$ bit. Rain: $-\log_2 0.25=2$ bits. The rarer one is more surprising.
# Average the surprise
Each outcome happens with its own probability, so take the weighted average (an expected value):
$$ H(p)=-\sum_k p_k\log_2 p_k
> $0.5(1)+0.25(2)+0.25(2)=1.5$ bits.
# The smallest and the largest
If one outcome has probability 1, then $H=0$: no uncertainty. The largest value comes when all K outcomes are equally likely, and then $H=\log_2K$.
> Three equally likely weathers would give $\log_2 3=1.585$ bits. Ours is 1.5, a bit more predictable because sun is more common.
# Cross-entropy: surprise when your forecast is wrong
The world follows p, but you believe q. Your surprise is computed with <i>your</i> numbers, $-\log q_k$, yet things happen with the <i>true</i> frequencies $p_k$:
$$ H(p,q)=-\sum_kp_k\log_2 q_k
> You believe q = (0.25, 0.25, 0.5). $0.5(2)+0.25(2)+0.25(1)=1.75$ bits. More than 1.5: wrong beliefs cost extra surprise.
# KL divergence: the extra cost
Subtract the surprise that cannot be avoided. What remains is the price of being wrong. The two logs combine, since $\log a-\log b=\log\frac ab$:
$$ D_{KL}(p\|q)=H(p,q)-H(p)=\sum_kp_k\log_2\frac{p_k}{q_k}
> $1.75-1.5=0.25$ bits.
It is never negative and is 0 only if q = p. You can't beat the truth. (It is not a real distance, because swapping p and q changes the value.)
# Why classifiers use it as a loss
For one training example we know the answer, so p is 1 for the right class and 0 for the others. All terms vanish except one:
$$ \text{loss}=-\log q_{\text{correct class}}
Minimising it means giving the right answer a high probability. In machine learning we use the natural log, and the unit is then called a nat.
> Model says 0.9 for the right class: loss $-\ln0.9=0.105$. It says 0.1: loss 2.303. It says 0.001: loss 6.9. Being confidently wrong is punished hard.
`);
