W('mean-median-mode',R`
Three ways to answer "what is a typical value?". The mean shares everything out equally, the median is the person standing in the middle of the queue, and the mode is the most popular value. They differ when the data has extremes.
Five salaries in thousands: 20, 25, 25, 30, 200.
# Mean: share it out equally
Put all the money on the table and divide it equally among everybody.
$$ \bar x=\frac{x_1+x_2+\dots+x_n}n=\frac1n\sum_{i=1}^nx_i
> $\frac{20+25+25+30+200}5=\frac{300}5=60$. Yet four of the five earn 30 or less!
# Why the mean is the balance point
Put weights on a ruler at the data values. It balances at the mean, because the distances on the left and right cancel. Here is the proof: add up all the deviations, and note that $\bar x$ is subtracted n times.
$$ \sum(x_i-\bar x)=\sum x_i-n\bar x=n\bar x-n\bar x=0
> $-40-35-35-30+140=0$. One far-away value balances four near ones.
# Median: stand in the middle
Sort the values. With an odd count, take the one in position $\frac{n+1}2$. With an even count there are two middle ones, so take their average.
> Sorted: 20, 25, <b>25</b>, 30, 200. Position $\frac{5+1}2=3$, so the median is 25.
> If there were a sixth person earning 40: 20, 25, 25, 30, 40, 200, and the median is $\frac{25+30}2=27.5$.
# Mode: the most popular
Count how often each value occurs. The most frequent one wins. There can be two modes, or none if nothing repeats. It is the only one of the three that works for categories such as colours.
> 25 occurs twice, so the mode is 25.
# What an outlier does
Change the 200 to 2000 and calculate again.
> Mean: $\frac{2100}5=420$. Median: still 25.
The mean uses the <i>size</i> of every value, so one extreme drags it along. The median uses only the <i>order</i>. We say that the median is <b>robust</b>. That is why newspapers report median income.
# Reading the shape from the three numbers
With a long tail on the right (salaries, house prices), the tail pulls the mean up, so usually mode ≤ median < mean. With a tail on the left it is the reverse. If the mean and median are nearly equal, the data is roughly symmetric.
# When values are not equally important
Give each value a weight $w_i$. Multiply, add, and divide by the total weight (not by n).
$$ \bar x_w=\frac{\sum w_ix_i}{\sum w_i}
> Grade 8 in a 4-credit course and grade 6 in a 2-credit course: $\frac{4\times8+2\times6}{4+2}=\frac{44}6=7.33$. A plain average would say 7.
`);
W('variance-sd',R`
Two classes can both average 70 marks, yet in one everybody scores 68–72 and in the other scores run from 30 to 100. Variance and standard deviation measure that spread: how far from the average is a typical value?
Data: 2, 4, 6, 8, with mean $\bar x=5$.
# Distance of each value from the mean
$$ x_i-\bar x
> $-3,\ -1,\ 1,\ 3$.
Why not just average them? Because they always add to 0; the minuses cancel the pluses.
# Get rid of the signs: square
Squaring makes everything positive, and gives far-away values extra importance.
> $9,\ 1,\ 1,\ 9$. Total 20.
# Average the squares: variance
If your data is the <b>whole population</b>, divide by how many there are:
$$ \sigma^2=\frac1N\sum(x_i-\mu)^2
> $20/4=5$.
# Why a sample uses n − 1
Usually we have only a sample and want to estimate the spread of the population. We measured distances from $\bar x$, but $\bar x$ was calculated from these same points, so it sits as close to them as possible. The true mean $\mu$ would be a little further away. So our total is slightly too small. Dividing by a smaller number corrects this exactly:
$$ s^2=\frac1{n-1}\sum(x_i-\bar x)^2
Another way to see it: once you know $\bar x$ and any 3 of the 4 values, the 4th is forced. Only $n-1$ values are free, which is called <b>degrees of freedom</b>.
> $20/3=6.67$.
# Back to normal units: standard deviation
If the data is in cm, variance is in cm². Take the square root:
$$ s=\sqrt{s^2}
> $\sqrt{6.67}=2.58$. Typical values lie about 2.6 away from 5.
# A faster way by hand
Multiply out $(x_i-\bar x)^2=x_i^2-2x_i\bar x+\bar x^2$ and add over all i. Since $\sum x_i=n\bar x$, the middle becomes $-2n\bar x^2$ and the last $+n\bar x^2$, leaving:
$$ \sum(x_i-\bar x)^2=\sum x_i^2-n\bar x^2
> $(4+16+36+64)-4\times25=120-100=20$. Same total, without any deviations.
# z-score: "how unusual is this value?"
Measure the distance from the mean using the SD as a ruler:
$$ z=\frac{x-\bar x}s
> For x = 8: $z=3/2.58=1.16$, a bit more than one SD above average.
For bell-shaped data, about 68% of values have z between −1 and 1, 95% between −2 and 2, and 99.7% between −3 and 3.
# Comparing the spread of different things
An SD of 5 kg is small for elephants and huge for cats. Divide by the mean: $CV=s/\bar x$, the <b>coefficient of variation</b>, which has no units.
> $2.58/5=0.52$, that is, a spread of 52% of the mean.
`);
W('percentiles-boxplot',R`
Percentiles say what share of the data lies below a value: "you scored better than 90% of the class". The box plot draws five of them, so that you see the middle, the spread and the strange values at a glance.
Data (sorted): 2, 4, 5, 7, 8, 10, 30. So $n=7$.
# What a percentile means
The p-th percentile is the value with about p% of the data at or below it. The 50th is the median. To find any of them, always <b>sort first</b>.
# Find the position in the queue
Number the sorted values from 1 to n. The 0th percentile should be position 1 and the 100th should be position n. So from start to end you walk $n-1$ steps, and p% of the way is:
$$ \text{position}=1+(n-1)\times\frac p{100}
> 25th percentile: $1+6\times0.25=2.5$. 50th: $1+6\times0.5=4$. 75th: $1+6\times0.75=5.5$.
# If the position is not whole, go part of the way
Position 2.5 means halfway between the 2nd and the 3rd value. This is called <b>interpolation</b>.
$$ \text{value}=\text{lower}+\text{fraction}\times(\text{upper}-\text{lower})
> $Q_1=4+0.5(5-4)=4.5$. Median $Q_2$ = 4th value = 7. $Q_3=8+0.5(10-8)=9$.
Books and programs use slightly different position rules, so small differences in the answer are normal. In an exam, use the rule from your course.
# IQR: the width of the middle half
$Q_1$, $Q_2$, $Q_3$ are the <b>quartiles</b>; they cut the data into four equal parts. The middle 50% lies between $Q_1$ and $Q_3$:
$$ \text{IQR}=Q_3-Q_1
> $9-4.5=4.5$. The 30 at the end has no effect on it.
# Fences: what counts as an outlier?
Walk one and a half box widths beyond each end of the box. Anything outside is flagged.
$$ \text{lower}=Q_1-1.5\,\text{IQR}\qquad\text{upper}=Q_3+1.5\,\text{IQR}
> Lower: $4.5-6.75=-2.25$. Upper: $9+6.75=15.75$. The value 30 is above 15.75, so it is an outlier.
Why 1.5? It is a convention by John Tukey. For bell-shaped data it flags only about 0.7% of the values.
# Draw it
The box runs from $Q_1$ to $Q_3$, with a line at the median. The whiskers go out to the furthest values that are still <i>inside</i> the fences (not to the fences themselves). Outliers are single dots.
> Box 4.5 to 9, line at 7, whiskers to 2 and 10, a dot at 30.
If the median line is not in the middle of the box, or one whisker is much longer, the data is skewed that way.
`);
W('skewness-kurtosis',R`
The mean says where, the SD says how wide. Two more numbers describe the shape: skewness (is one tail longer?) and kurtosis (how extreme are the extremes?).
Data: 1, 2, 2, 3, 7. Mean 3. Dividing by n, the variance is $(4+1+1+0+16)/5=4.4$ and the SD is 2.098.
# Put the data on a common scale
We care about shape, not units. So convert each value into "number of SDs from the mean":
$$ z_i=\frac{x_i-\bar x}s
> $-0.953,\ -0.477,\ -0.477,\ 0,\ 1.907$.
# Skewness: average of the cubes
Squares lose the sign, but cubes keep it: $(-2)^3=-8$. Cubes also make big values huge. So if one tail is longer, its few large cubes win against the many small ones on the other side.
$$ g_1=\frac1n\sum z_i^3
> $\frac{-0.867-0.108-0.108+0+6.934}5=\frac{5.85}5=1.17$. Positive, so there is a long right tail (the 7).
Symmetric data gives 0, because each plus is cancelled by an equal minus.
Rough guide: between −0.5 and 0.5 is nearly symmetric; beyond ±1 is strongly skewed.
# Kurtosis: average of the fourth powers
A fourth power is always positive and explodes for extreme values: a point at z = 1 adds 1, but a point at z = 4 adds 256. So this number is almost entirely about how heavy the tails are.
$$ \text{kurtosis}=\frac1n\sum z_i^4
> $\frac{0.826+0.052+0.052+0+13.22}5=2.83$.
# Compare with the normal curve
A normal distribution has kurtosis exactly 3, so we subtract 3 to make "normal" equal zero:
$$ \text{excess kurtosis}=\frac1n\sum z_i^4-3
Positive: extreme values are more common than in a bell curve (share price jumps). Negative: fewer extremes (dice rolls).
> $2.83-3=-0.17$, close to normal, but with 5 points this means very little. You need hundreds of values for a reliable kurtosis.
# Repairing a right skew
Many methods prefer symmetric data. Taking logs squeezes large values much more than small ones: 10, 100, 1000 become (base 10) 1, 2, 3, evenly spaced. A square root does the same more gently. Box–Cox tries many powers and picks the best.
`);
W('correlation',R`
Do two things move together? Correlation is a number from −1 to 1. +1: they rise together on a perfect line. −1: one rises as the other falls. 0: no straight-line relation.
Data: hours x = 1, 2, 3, 4, 5 and marks y = 2, 4, 5, 4, 5. Means $\bar x=3$ and $\bar y=4$.
# The key trick: multiply the deviations
For each student ask: above or below average in x? And in y? Multiply the two deviations. Both above: plus × plus = plus. Both below: minus × minus = plus. One above, one below: minus. So agreement gives plus, disagreement gives minus.
$$ (x_i-\bar x)(y_i-\bar y)
> $(-2)(-2)=4,\ (-1)(0)=0,\ (0)(1)=0,\ (1)(0)=0,\ (2)(1)=2$. Total: 6.
# Average them: covariance
$$ \text{cov}(x,y)=\frac1{n-1}\sum(x_i-\bar x)(y_i-\bar y)
Positive means that agreement wins. (We divide by $n-1$ for the same reason as in the sample variance.)
> $6/4=1.5$. Positive, so more hours goes with more marks.
# The problem with covariance
Measure the time in minutes instead of hours and the covariance becomes 60 times bigger, although nothing about the students changed. So 1.5 alone does not tell you whether the link is strong.
# Remove the units: divide by both SDs
$$ r=\frac{\text{cov}(x,y)}{s_x\,s_y}
Now minutes or hours makes no difference, since $s_x$ also grows by 60 and cancels. The $n-1$ also cancels, which gives the version used by hand:
$$ r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2}\ \sqrt{\sum(y_i-\bar y)^2}}
> $\sum(x-\bar x)^2=4+1+0+1+4=10$ and $\sum(y-\bar y)^2=4+0+1+0+1=6$. So $r=\frac6{\sqrt{60}}=\frac6{7.746}=0.775$. A strong positive relation.
# Why it can never go beyond ±1
Look at the formula again: it is (dot product) ÷ (length × length). That is exactly the cosine of the angle between the two lists of deviations, and a cosine always lies between −1 and 1.
# What r² tells you
Square it, and you get the share of the variation in y that a straight line on x explains.
> $0.775^2=0.6$: hours explain 60% of the differences in marks.
# Two warnings
r sees only straight lines. For x = −2, −1, 0, 1, 2 and $y=x^2$, the products are $(-2)(2)+(-1)(-1)+0+(1)(-1)+(2)(2)=0$. So r = 0, even though y is completely determined by x! Always look at the plot.
And correlation is not causation: ice cream sales and drownings rise together because of hot weather.
# Spearman: use ranks instead
Replace the values with their ranks (smallest = 1, next = 2, …) and compute the same r. Now it asks only "does y go up when x goes up?", whether straight or curved, and a single extreme value cannot dominate.
`);
W('sampling',R`
You cannot ask everybody, so you ask some. The maths tells you how far off the sample is likely to be, and how clever sampling gives better answers for the same money.
# Simple random sampling
Put every name in a hat and draw n of them. Each group of n people is equally likely. Then the sample mean is right on average (<b>unbiased</b>): $E[\bar x]=\mu$. Any single sample can still be off.
# How far off? The standard error
From the law of large numbers, averaging n values shrinks the spread by $\sqrt n$:
$$ \text{SE}=\frac\sigma{\sqrt n}
> Incomes with $\sigma=20$ (thousand) and n = 100: SE = 2. Our estimate is typically off by about 2.
The population size does not appear! 1000 people describe a country about as well as they describe a city.
# Small populations: a correction
If you sample a large part of the population, you know more than the formula thinks. In the extreme case you ask all N people and there is no error at all. So multiply by:
$$ \sqrt{\frac{N-n}{N-1}}
> With N = 500 and n = 100: $\sqrt{400/499}=0.895$, so SE $=2\times0.895=1.79$. If n = N the factor is 0, as it should be. For a huge N it is nearly 1, so ignore it.
# Stratified sampling: sample each group separately
Suppose 60% of the students are in arts and 40% in science, and marks differ between them. With pure luck you might draw too many from science. Instead, sample inside each group and combine the means using the true shares $W_h=N_h/N$:
$$ \bar x_{st}=\sum_hW_h\,\bar x_h
> Arts mean 60, science mean 80: $0.6\times60+0.4\times80=68$.
It is more accurate because one source of luck (how many from each group) has been removed. Only the variation <i>inside</i> the groups remains.
# Cluster sampling: choose whole groups
Pick 10 schools at random and ask everybody there. Much cheaper than travelling to 500 schools. But children in one school resemble each other, so 100 children from one school tell you less than 100 from everywhere. The error is usually larger.
# Systematic sampling
Take a random start, then every k-th item, for example every 20th customer. Simple, but dangerous if the list has a rhythm that matches k.
# When more data does not help
SE covers only random luck. If the <i>method</i> is lopsided, a bigger sample only makes you more sure of a wrong answer. <b>Selection bias</b>: an online poll misses people without internet. <b>Non-response bias</b>: angry customers reply more often. <b>Survivorship bias</b>: you study only the companies that still exist.
`);
W('confidence-intervals',R`
A sample gives one guess, such as "average 50". But how sure are you? A confidence interval gives an honest range: "somewhere from 48 to 52". The maths turns the bell curve around, from "where will samples land?" to "where could the truth be?".
Example: $n=64$ people, sample mean $\bar x=50$, known $\sigma=8$.
# How much does the sample mean wobble?
From the CLT, sample means follow a bell curve around the true mean $\mu$, with SD equal to the standard error.
$$ \text{SE}=\frac\sigma{\sqrt n}
> $8/\sqrt{64}=1$.
# Where do 95% of the samples land?
In a bell curve, the middle 95% lies within 1.96 SDs of the centre (2.5% is left out on each side). So:
$$ P\Big(-1.96\le\frac{\bar x-\mu}{\text{SE}}\le1.96\Big)=0.95
In words: 95% of the time, $\bar x$ lies within 1.96 SEs of the truth.
# Turn it around
If I am within 2 metres of you, then you are within 2 metres of me. In algebra: multiply all three parts by SE, then rearrange so that $\mu$ stands alone in the middle.
$$ \bar x-1.96\,\text{SE}\ \le\ \mu\ \le\ \bar x+1.96\,\text{SE}
> $50\pm1.96\times1$ gives <b>[48.04, 51.96]</b>.
# The general recipe
$$ \text{estimate}\ \pm\ \text{critical value}\times\text{standard error}
Nearly every interval in statistics has this form. For 90% use 1.645, for 95% use 1.96, for 99% use 2.576. To be more sure, you must accept a wider range.
# When σ is unknown (almost always)
We replace $\sigma$ by s, calculated from the sample. But s is itself a guess, so there is more uncertainty, and we need a slightly larger multiplier. It comes from the <b>t distribution</b> with $n-1$ degrees of freedom:
$$ \bar x\ \pm\ t_{n-1}\frac s{\sqrt n}
> With n = 10 the multiplier is 2.262, with n = 64 it is 1.998, and for very large n it returns to 1.96.
# For percentages
A single yes/no answer has variance $p(1-p)$, so its SD is the square root of that:
$$ \hat p\ \pm\ 1.96\sqrt{\frac{\hat p(1-\hat p)}n}
> 540 of 1000 say yes: $0.54\pm1.96\sqrt{\frac{0.54\times0.46}{1000}}=0.54\pm0.031$, that is, 51% to 57%.
# How many people do I need?
Call the wanted "±" part E. Take $E=\frac{z\sigma}{\sqrt n}$, solve for $\sqrt n=\frac{z\sigma}E$, and square:
$$ n=\Big(\frac{z\,\sigma}E\Big)^2
> For ±0.5 instead of ±1.96: $\left(\frac{1.96\times8}{0.5}\right)^2=983.4$, so 984 people (always round up).
# What "95%" really means
The truth $\mu$ is a fixed number; it does not jump around. The <i>interval</i> does, because each sample gives a different one. If 100 teams repeated the study, about 95 of their intervals would contain $\mu$. We cannot know whether ours is one of them.
`);
W('hypothesis-testing',R`
A hypothesis test is like a court case. We assume "innocent" (nothing special is going on) and ask: how strange would our data be if that were true? If it would be very strange, we stop believing in innocence.
Example: a machine should fill 500 g. We weigh $n=36$ packs and get mean 497 g. It is known that $\sigma=9$ g. Is the machine off?
# Write down two claims
$H_0$, the <b>null hypothesis</b>, is the boring claim: nothing is wrong. $H_1$ is what you would like to detect.
$$ H_0:\mu=500\qquad H_1:\mu\neq500
≠ means that we care about both too little and too much (<b>two-sided</b>). If you care about only one direction, use > or < (one-sided), and decide this before seeing the data.
# Choose how strict to be
$\alpha$ ("alpha") is the false-alarm rate you accept: the chance of convicting an innocent. The usual choice is 0.05. Choose it before you look.
# How far is the data from the claim?
The gap is 3 g. Is that a lot? It depends on how much averages wobble by pure luck, and that is the standard error. So measure the gap in SEs:
$$ z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}=\frac{\text{what we saw}-\text{what }H_0\text{ says}}{\text{typical luck}}
> SE $=9/\sqrt{36}=1.5$, so $z=\frac{497-500}{1.5}=-2$. Our result is 2 "lucks" below the claim.
# How strange is that? The p-value
Assume $H_0$ is true. What is the chance of getting a result <b>at least this far away</b>? That is the area in the tail of the bell curve beyond z. For a two-sided test, count both tails:
$$ p=2\,\big(1-\Phi(|z|)\big)
> $\Phi(2)=0.9772$, so $p=2\times0.0228=0.0455$. If the machine were fine, only 4.6% of samples would be this far off.
# Decide
If $p\le\alpha$: reject $H_0$; the result is "statistically significant". If $p>\alpha$: we "fail to reject".
> $0.0455\le0.05$, so reject. There is evidence that the machine underfills.
"Fail to reject" does not mean "$H_0$ is proven". It is like "not guilty": there was not enough evidence.
# Two other ways, same decision
Compare z with a cut-off: for 5% two-sided, reject if $|z|>1.96$. Or build the 95% confidence interval and see whether it contains 500.
> $2>1.96$: reject. Interval: $497\pm1.96\times1.5=[494.06,\ 499.94]$, and 500 is outside. All three agree.
# What the p-value is not
It is <b>not</b> the probability that $H_0$ is true. It was calculated <i>assuming</i> that $H_0$ is true. It also says nothing about importance: with a million packs, even 0.1 g would be "significant". Always report the size of the effect as well.
`);
W('t-test',R`
The t-test asks whether a difference in averages is real or just luck, when you do not know the true spread and have to estimate it from the same small sample. Its form is always: signal ÷ noise.
# One sample against a fixed value
It is the z-test, except that s (from the sample) replaces the unknown $\sigma$.
$$ t=\frac{\bar x-\mu_0}{s/\sqrt n}
> Claim: a battery lasts 10 hours. Data: 8, 9, 9, 10, 9. Mean 9. Squared deviations: 1, 0, 0, 1, 0, total 2, so $s^2=2/4=0.5$ and $s=0.707$.
> $\text{SE}=0.707/\sqrt5=0.316$ and $t=\frac{9-10}{0.316}=-3.16$.
# Why "t" and not "z"?
With only 5 values, s could easily be too small by luck, and then the ratio looks too big. So large values of t happen by chance more often than large z. The t distribution allows for this with <b>fatter tails</b>. Its exact shape depends on the degrees of freedom, $df=n-1$. With many data points it becomes the normal curve.
> For df = 4 the 5% cut-off is 2.776 (for z it is 1.96). Since $3.16>2.776$, we reject: these batteries last less than 10 hours.
# Two separate groups (Welch)
Now both averages are uncertain. The signal is the difference. For the noise, remember that variances of independent things add, even when you subtract the things:
$$ t=\frac{\bar x_1-\bar x_2}{\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}}
> Group 1: mean 75, s = 8, n = 16. Group 2: mean 69, s = 6, n = 16. Noise: $\sqrt{\frac{64}{16}+\frac{36}{16}}=\sqrt{6.25}=2.5$. $t=6/2.5=2.4$.
The degrees of freedom come from a messy formula that software handles (about 28 here, cut-off 2.05). So the difference is significant.
# Two groups with equal spread (pooled)
If you can assume that both groups have the same true variance, combine the two estimates into a single better one. It is a weighted average; the bigger group counts more.
$$ s_p^2=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}\qquad t=\frac{\bar x_1-\bar x_2}{s_p\sqrt{\frac1{n_1}+\frac1{n_2}}}
> $s_p^2=\frac{15\times64+15\times36}{30}=50$, and $t=\frac6{\sqrt{50}\sqrt{1/8}}=2.4$ with df = 30. With equal group sizes, t is the same as Welch's. When in doubt, use Welch.
# The same people twice (paired)
Before and after a diet, for the same people: do not treat them as two groups. Take each person's own difference $d_i$, and run a one-sample test on the differences against 0.
$$ t=\frac{\bar d}{s_d/\sqrt n}
Why is it better? People differ a lot from one another. In the difference, that part cancels, because each person is compared with themselves. Less noise means a bigger t.
> Weight changes: −2, −1, −3, −2. Mean −2, $s_d=\sqrt{2/3}=0.816$, SE = 0.408, $t=-4.9$, df = 3, cut-off 3.18: significant.
# Reach the decision
Compare |t| with the cut-off from the t table for your df, or let software give the p-value. Then report the difference itself with a confidence interval, not only "p < 0.05".
`);
W('type-errors-power',R`
A test can be wrong in two ways: a false alarm (seeing an effect that is not there), or a miss (not seeing one that is). Power is the chance of catching a real effect. Working it out beforehand tells you how much data you need.
Example: does a new method raise the score by $\delta=2$ points? $\sigma=10$, $n=100$, $\alpha=0.05$, one-sided.
# Name the two mistakes
$$ \alpha=P(\text{reject }H_0\mid H_0\text{ is true})\qquad \beta=P(\text{do not reject}\mid H_1\text{ is true})
<b>Type I</b> ($\alpha$): the smoke alarm rings, but there is no fire. You choose this rate. <b>Type II</b> ($\beta$): there is a fire and the alarm stays silent. <b>Power</b> $=1-\beta$: there is a fire and the alarm rings.
# Where does the alarm go off?
If there is no effect, sample means follow a bell curve around $\mu_0$ with standard error SE. We allow 5% false alarms, so we put the line where only 5% lies to the right. That is 1.645 SEs up:
$$ \text{reject if }\ \bar x>\mu_0+z_\alpha\,\text{SE}\qquad \text{SE}=\frac\sigma{\sqrt n}
> SE $=10/\sqrt{100}=1$. The line is at $\mu_0+1.645$.
# What if the effect is real?
Then the bell curve is centred at $\mu_0+\delta$, shifted to the right. Power is the part of this shifted curve beyond the line. How far is the line from the new centre, in SEs?
$$ \frac{(\mu_0+z_\alpha\text{SE})-(\mu_0+\delta)}{\text{SE}}=z_\alpha-\frac\delta{\text{SE}}
> $1.645-2=-0.355$. The line lies slightly <i>left</i> of the new centre.
# Read off the power
The area to the right of $-0.355$ equals the area to the left of $+0.355$, by symmetry:
$$ \text{power}=\Phi\Big(\frac{\delta}{\text{SE}}-z_\alpha\Big)=\Phi\Big(\frac{\delta\sqrt n}\sigma-z_\alpha\Big)
> $\Phi(0.355)=0.64$. Even if the method really works, there is a 36% chance that we miss it.
# How many people do I need?
We want, say, 80% power. From the table, $\Phi(0.84)=0.80$, so $z_\beta=0.84$. Set the inside equal to $z_\beta$ and solve step by step: $\frac{\delta\sqrt n}\sigma=z_\alpha+z_\beta$, then $\sqrt n=\frac{(z_\alpha+z_\beta)\sigma}\delta$, then square:
$$ n=\Big(\frac{(z_\alpha+z_\beta)\,\sigma}\delta\Big)^2
> $\left(\frac{(1.645+0.84)\times10}2\right)^2=12.43^2=154.4$, so 155 people. For a two-sided test use 1.96 instead of 1.645.
# What raises the power?
Look at $\frac{\delta\sqrt n}\sigma-z_\alpha$. A bigger effect $\delta$, more data n, or less noise $\sigma$ all help. So does a larger $\alpha$, but you pay with more false alarms. And since n stands under a root, an effect half as large needs <b>four times</b> as many people.
`);
W('chi-square',R`
For counts in categories we ask: do the numbers differ from what we expected by more than luck? Chi-square adds up all the surprises, cell by cell.
Example: do men and women prefer different drinks? Men: 30 tea, 20 coffee. Women: 20 tea, 30 coffee. 100 people in total.
# What would we expect if there were no link?
$H_0$: gender and drink are independent. For independent things probabilities multiply: P(man and tea) = P(man) × P(tea). Turn it into a count by multiplying by the total:
$$ E=\text{total}\times\frac{\text{row total}}{\text{total}}\times\frac{\text{column total}}{\text{total}}=\frac{\text{row total}\times\text{column total}}{\text{grand total}}
> Men 50, tea 50, everybody 100: $E=\frac{50\times50}{100}=25$. Here all four cells expect 25.
# Compare observed with expected
Take $O-E$ for each cell. Square it, so that plus and minus do not cancel.
> $(30-25)^2=25$, and the same in all four cells.
# Why divide by E?
Being off by 5 is a big deal when you expected 10, but nothing when you expected 10,000. For counts, the natural random variation (the variance) is about as large as E itself. So dividing by E measures the surprise relative to luck.
$$ \chi^2=\sum\frac{(O-E)^2}E
> $\frac{25}{25}\times4=4.0$.
Zero means perfect agreement with $H_0$. Bigger means more surprise.
# Degrees of freedom: how many cells are free?
The row and column totals are fixed. In a 2×2 table, once you fill in one cell, the other three are forced. In general, the last row and the last column are always forced:
$$ df=(r-1)(c-1)
> $(2-1)(2-1)=1$.
More free cells means more chance for luck to add up, so the cut-off grows with df.
# Decide
Compare with the chi-square table. The test is always one-sided, since only a <i>large</i> value speaks against $H_0$.
> For df = 1 and α = 0.05 the cut-off is 3.84. Since $4.0>3.84$, we reject independence (p = 0.046): preference does seem to depend on gender.
# The other version: goodness of fit
Does one list of counts match a claimed distribution? The formula is the same, with $E=n\times$ claimed probability, and $df=k-1$ (the last of k counts is forced by the total).
> 60 rolls of a die give 8, 9, 12, 11, 6, 14, with 10 expected each. $\chi^2=\frac{4+1+4+1+16+16}{10}=4.2$. Cut-off for df = 5: 11.07. The die looks fair.
# When not to use it
If expected counts are very small, one person more or less makes a huge difference. Rule: every E should be at least 5. Otherwise merge categories or use Fisher's exact test. Always put in counts, never percentages.
`);
W('anova',R`
Comparing three or more groups? ANOVA asks one question: are the group averages further apart than you would expect from the ordinary variation inside the groups?
Example with three teaching methods, A: 4, 5, 6. B: 6, 7, 8. C: 8, 9, 10.
# Why not many t-tests?
With 3 groups you would need 3 tests, each with a 5% false-alarm risk. Together that is about 14%. With 10 groups there are 45 tests. ANOVA makes a single test for everything.
# Find the averages
> $\bar x_A=5$, $\bar x_B=7$, $\bar x_C=9$. Average of everything (<b>grand mean</b>): 7.
# Split each deviation in two
How far is one value from the grand mean? Go there in two hops: first from the value to its own group mean, then from the group mean to the grand mean.
$$ x_{ij}-\bar x=\underbrace{(x_{ij}-\bar x_j)}_{\text{within the group}}+\underbrace{(\bar x_j-\bar x)}_{\text{between groups}}
($x_{ij}$ is person i in group j.) Square and add over everybody. The mixed terms disappear, because deviations inside a group add to zero. So:
$$ SS_T=SS_W+SS_B
SS means "sum of squares".
# Within: ordinary noise
$$ SS_W=\sum_j\sum_i(x_{ij}-\bar x_j)^2
> Every group has deviations −1, 0, 1, giving 2 per group. $SS_W=6$.
# Between: the effect
Every person in a group makes the same second hop, so multiply by the group size $n_j$.
$$ SS_B=\sum_jn_j(\bar x_j-\bar x)^2
> $3(5-7)^2+3(7-7)^2+3(9-7)^2=12+0+12=24$. Check: the total is $9+4+1+1+0+1+1+4+9=30=24+6$.
# Make them comparable: divide by degrees of freedom
The two sums are built from different amounts of free information. Among k group means, $k-1$ are free. Among N people, one is lost for each group mean, leaving $N-k$.
$$ MS_B=\frac{SS_B}{k-1}\qquad MS_W=\frac{SS_W}{N-k}
> $MS_B=24/2=12$ and $MS_W=6/6=1$.
# The F ratio
$$ F=\frac{MS_B}{MS_W}=\frac{\text{effect + noise}}{\text{noise}}
If the methods are all equal, group means differ only by luck, so top and bottom both measure the same noise and F is about 1. A real effect makes the top bigger.
> $F=12/1=12$. The cut-off for df (2, 6) at 5% is 5.14, so at least one method differs.
# Which one? And how much?
F says only "not all equal". To find the pairs that differ, use a follow-up test such as Tukey's HSD, which corrects for making many comparisons. The effect size is the share of all variation explained by the groups:
$$ \eta^2=\frac{SS_B}{SS_T}
> $24/30=0.8$. The method explains 80% of the variation. Huge.
`);
W('maximum-likelihood',R`
You see some data. Which setting of the model makes that data the least surprising? That is maximum likelihood, and most of the loss functions in machine learning come from it.
Example: a coin is flipped 10 times and shows 7 heads. What is p, the chance of heads?
# Turn the question round
Probability: "p is known, how likely is this data?" Likelihood: "the data is known, how well does each p explain it?" The formula is the same; only what we vary is different.
> If p = 0.5, this exact sequence has probability $0.5^{10}=0.00098$. If p = 0.7: $0.7^7\times0.3^3=0.0022$. So p = 0.7 explains the data over twice as well.
# Write the likelihood
The flips are independent, so multiply their probabilities. ($\theta$, "theta", is the general name for the unknown setting. $\prod$ means multiply them all.)
$$ L(\theta)=p(x_1\mid\theta)\times p(x_2\mid\theta)\times\dots=\prod_ip(x_i\mid\theta)
> Coin: $L(p)=p^7(1-p)^3$.
# Take the logarithm
Multiplying thousands of small numbers gives something so tiny that computers round it to 0. Products are also painful to differentiate. The log turns the product into a sum, and because log always increases, the highest point stays at the same p.
$$ \ell(\theta)=\sum_i\log p(x_i\mid\theta)
> $\ell(p)=7\log p+3\log(1-p)$. The powers have come down in front.
# Find the top
At the top of a hill the slope is 0. The derivative of $\log p$ is $\frac1p$. For $\log(1-p)$ it is $\frac{-1}{1-p}$ (chain rule: the inside gives −1).
$$ \frac{d\ell}{dp}=\frac kp-\frac{n-k}{1-p}=0
Move one term to the other side and cross-multiply: $k(1-p)=(n-k)p$. Expand: $k-kp=np-kp$. The $kp$ cancels, leaving $k=np$:
$$ \hat p=\frac kn
> $\hat p=7/10=0.7$. Just the share of heads! The maths confirms common sense. The hat means "estimate".
# The same for a normal distribution
Take logs of the bell curve. The e disappears and leaves a squared distance:
$$ \ell=-\frac1{2\sigma^2}\sum(x_i-\mu)^2-n\log\sigma+\text{constant}
To make it large in $\mu$, make $\sum(x_i-\mu)^2$ small. The slope is 0 when $\sum(x_i-\mu)=0$, so $\hat\mu=\bar x$. Doing the same with $\sigma$ gives $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$ (with n, not n − 1, so it is slightly too small).
# The link to machine learning
Look again: maximum likelihood with normal noise = <b>smallest sum of squared errors</b>. That is where the MSE loss comes from. For yes/no data, the negative of $\ell$ is exactly <b>cross-entropy</b>. Training usually means "minimise the negative log-likelihood".
# Good to know
With a lot of data, the MLE is close to the truth, and roughly normal around it. With little data it can be silly: 3 heads out of 3 gives $\hat p=1$, "tails is impossible". Bayesian inference repairs that.
`);
W('bayesian-inference',R`
Start with a belief, see data, and end with an updated belief. The result is not a single number but a full curve that shows how plausible each value is.
Example: a new button's click rate p. You suspect about 20%. Then you see 3 clicks from 10 visitors.
# Bayes' theorem for an unknown number
It is the same formula as for the medical test, with $\theta$ = the unknown quantity and D = the data.
$$ p(\theta\mid D)=\frac{p(D\mid\theta)\;p(\theta)}{p(D)}
The bottom p(D) does not contain $\theta$. It only rescales the curve so that its total area is 1. We can leave it out and write "is proportional to" ($\propto$):
$$ \text{posterior}\ \propto\ \text{likelihood}\times\text{prior}
# Write the belief as a curve: the Beta distribution
We need a curve over the values from 0 to 1. The Beta distribution is made for this:
$$ \text{Beta}(a,b):\quad p^{a-1}(1-p)^{b-1}\qquad\text{mean}=\frac a{a+b}
Think of a as "yeses imagined beforehand" and b as "noes imagined beforehand". Large a and b mean a strong opinion.
> "About 20%, but I'm not very sure": Beta(2, 8), with mean $2/10=0.2$.
# How well does each p explain the data?
Binomial: k successes and $n-k$ failures. We drop the counting number in front, since it does not contain p.
$$ \text{likelihood}\propto p^k(1-p)^{n-k}
> $p^3(1-p)^7$.
# Multiply
When you multiply powers with the same base, you add the exponents:
$$ p^{k}(1-p)^{n-k}\times p^{a-1}(1-p)^{b-1}=p^{a+k-1}(1-p)^{b+n-k-1}
Look closely: that is again a Beta curve, with new numbers:
$$ \text{posterior}=\text{Beta}(a+k,\ b+n-k)
So updating is just adding: successes to a, failures to b.
> Beta(2 + 3, 8 + 7) = Beta(5, 15).
# Read the answer
$$ \text{posterior mean}=\frac{a+k}{a+b+n}
> $5/20=0.25$. It lies between the belief (0.20) and the data (0.30).
It is really a weighted average: the belief weighs $a+b=10$ and the data weighs $n=10$, so here it is exactly in the middle.
# More data wins
> With 300 clicks from 1000: $\frac{302}{1010}=0.299$. The initial belief hardly matters any more.
Two people who start with different opinions end up agreeing once they see enough of the same data.
# A range of plausible values
Cut off 2.5% on each side of the posterior curve. This is the 95% <b>credible interval</b>.
> For Beta(5, 15) it is about 0.09 to 0.46: still very uncertain after 10 visitors.
Here you really may say "there is a 95% probability that p lies in this range" (given your prior). For a confidence interval you may not.
`);
W('bootstrap',R`
How much would my result change with a different sample? You cannot afford a new sample, so let the computer pretend: draw again and again from the data you already have, and watch how much the result wobbles.
Data: 3, 5, 7, 8, 12. We want the uncertainty of the median (7). There is no easy formula for it.
# The idea
Ideally you would go back to the population many times. You can't. But your sample is the best picture you have of the population. So treat the sample <i>as if</i> it were the population, and draw from it.
# Draw a bootstrap sample
Draw n values from your n values <b>with replacement</b>: after each draw the value goes back, so it can come up again. (Without replacement you would always get the same n values, only in a different order, and learn nothing.)
> Sample 1: 5, 5, 8, 12, 3. Sorted 3, 5, <b>5</b>, 8, 12, median 5.
> Sample 2: 7, 12, 8, 8, 3. Median 8.
> Sample 3: 7, 3, 7, 12, 5. Median 7.
# How many points are left out?
The chance that one given point is not chosen in a single draw is $1-\frac1n$. For it to be missed n times, multiply n times:
$$ \Big(1-\frac1n\Big)^n\ \approx\ e^{-1}=0.368
So on average about 37% of the points are missing from a sample. Random forests use these "out-of-bag" points for testing.
> n = 5: $0.8^5=0.328$. n = 100: $0.99^{100}=0.366$.
# Repeat many times
Do this B times, for example 10,000. Each time compute your statistic. The star means "from a bootstrap sample":
$$ \hat\theta^*_1,\ \hat\theta^*_2,\ \dots,\ \hat\theta^*_B
# Standard error: the spread of those results
$$ \text{SE}_{boot}=\sqrt{\frac1{B-1}\sum_{b=1}^B\big(\hat\theta^*_b-\bar\theta^*\big)^2}
It is only the ordinary standard deviation of the B results.
# Confidence interval: cut off the ends
Sort the B results. Drop the lowest 2.5% and the highest 2.5%. What is left is a 95% interval.
> With 10,000 sorted medians, take number 250 and number 9750. In our tiny example that gives 3 to 12: with 5 points we know very little.
# When it works, and when not
Its great strength: it works for almost any statistic (median, correlation, a model's accuracy) without a formula. But it cannot invent information. If the sample is biased or tiny, so is the bootstrap. It is poor for the maximum, because no resample can exceed your largest value. For time series, resample whole blocks rather than single points.
`);
W('ab-testing',R`
Show version A to half of your visitors and version B to the other half, chosen at random. Is B really better, or was it just luck? It is a hypothesis test for two percentages.
Data: A had 100 purchases from 1000 visitors, B had 130 from 1000.
# Why random groups?
If you showed B only at weekends, any difference could come from the weekend. A coin flip per visitor makes the groups alike in everything (age, device, mood), except for the version. So a real difference must be <i>caused</i> by the version.
# Calculate the two rates
$$ \hat p_A=\frac{x_A}{n_A}\qquad\hat p_B=\frac{x_B}{n_B}
> $\hat p_A=0.10$ and $\hat p_B=0.13$. Difference: 0.03, that is, 3 percentage points.
# Suppose there is no difference
$H_0$: both have the same true rate. Then all visitors are really one big group, and the best guess for the shared rate is all purchases divided by all visitors:
$$ \hat p=\frac{x_A+x_B}{n_A+n_B}
> $\frac{230}{2000}=0.115$. This is the "pooled" rate.
# How big can luck be?
The variance of one rate is $\frac{p(1-p)}n$. We look at a difference of two independent rates, and variances add:
$$ \text{SE}=\sqrt{\hat p(1-\hat p)\Big(\frac1{n_A}+\frac1{n_B}\Big)}
> $\sqrt{0.115\times0.885\times0.002}=\sqrt{0.0002036}=0.01427$.
# Signal ÷ noise
$$ z=\frac{\hat p_B-\hat p_A}{\text{SE}}
> $z=0.03/0.01427=2.10$. The two-sided p-value is 0.036, below 0.05: significant.
# How big is the improvement?
"Significant" is not enough; you want a range. Now we no longer assume equal rates, so each group uses its own variance:
$$ (\hat p_B-\hat p_A)\pm1.96\sqrt{\frac{\hat p_A(1-\hat p_A)}{n_A}+\frac{\hat p_B(1-\hat p_B)}{n_B}}
> $0.03\pm1.96\times0.01425=[0.002,\ 0.058]$. The gain is somewhere between almost nothing and nearly 6 points.
# How many visitors do I need?
Decide <b>before</b> starting. $\delta$ is the smallest improvement you care about, and $\bar p$ is the average rate. The formula has the same form as in the power topic; the factor 2 is there because there are two groups:
$$ n\ \text{per group}\approx\frac{(z_{\alpha/2}+z_\beta)^2\cdot2\bar p(1-\bar p)}{\delta^2}
> To detect 10% → 12% with 80% power: $\frac{(1.96+0.84)^2\times2\times0.11\times0.89}{0.02^2}=\frac{7.84\times0.1958}{0.0004}\approx3838$ per group.
# Classic mistakes
<b>Peeking:</b> looking every day and stopping as soon as p < 0.05. Each look is another chance for a false alarm, so the true error rate goes far above 5%. <b>Many metrics:</b> test 20 and one will be "significant" by luck. <b>Novelty:</b> people click on something because it is new. <b>Uneven split:</b> if a planned 50/50 gives 55/45, something in the setup is broken.
`);
