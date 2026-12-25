W('eda',R`
Exploratory data analysis means getting to know the data before modelling. The maths is simple, mostly counts, averages and correlations. The skill lies in asking the right questions in the right order.
Example table: ages 25, 30, 35, 40, (missing) and incomes 30, 40, 45, 60, 200.
# How big is it and what is in it?
n = number of rows (people), p = number of columns (facts about them). Decide the type of each column: a number, a category, a date or text. The type decides which summary makes sense. A postcode looks like a number, but averaging postcodes is nonsense.
> Here n = 5 and p = 2, both numeric.
# One column at a time
For numbers, compare the mean with the median. A large gap is a sign of a long tail or an error.
> Income: mean $\frac{375}5=75$, median 45. The mean is much larger, so something is pulling it up: the 200. Is it a typing mistake or a rich person? Go and check.
For categories, count how often each one occurs. Watch for very rare ones, and for the same thing spelled in two ways ("Delhi" and "delhi").
# How much is missing?
$$ \text{share missing}=\frac{\text{number of empty cells}}n
> Age: $1/5=20\%$. Below 5% is usually harmless. Above 50%, ask whether the column is useful at all.
# Two columns together
For two numbers, use the correlation r (from −1 to 1) and a scatter plot. For a number and a category, compare the group means. For two categories, use a table of counts.
Put all the r values into a grid, with one row and one column per feature. $r_{jk}$ is the correlation between feature j and feature k. The diagonal is 1, because every column agrees perfectly with itself.
> Two features with r = 0.98 say nearly the same thing. You may drop one.
# Look at the target
What do you want to predict, and how is it distributed? If 95% of cases are "no", then a stupid model that always says "no" is already 95% accurate. You need to know that before celebrating 95%.
# Hunt for leakage
If a feature correlates almost perfectly with the target ($|r|\approx1$), be suspicious, not happy. It may contain the answer.
> Predicting whether a patient will be admitted, with a column "ward number" that is filled in only <i>after</i> admission. Great in testing, useless in real life.
Ask of every column: "would I know this at the moment of prediction?"
`);
W('missing-values',R`
Real data has holes, and most models cannot handle them. You can remove the rows or fill in a guess. The maths shows what each choice does to your data, so that you can choose with open eyes.
Data: 10, 20, 30, ?, ?
# First ask: why is it missing?
<b>MCAR</b> (missing completely at random): pure accident, say a sensor glitch. The remaining data is still a fair sample.
<b>MAR</b> (missing at random): it depends on something else that you can see. Men skip a question more often, and you know who is a man. You can correct for it.
<b>MNAR</b> (missing not at random): it depends on the hidden value itself. Rich people hide their income. The remaining incomes are then too low, and no simple filling repairs this.
# Option 1: delete
Drop the rows with holes. Fine for a few accidental ones, but losses add up quickly over many columns.
> 10 columns, each 5% missing at random: a row is complete with probability $0.95^{10}=0.60$. You would lose 40% of your rows!
# Option 2: fill with the mean
$$ x_{\text{missing}}\leftarrow\bar x
> Mean of 10, 20, 30 is 20. The filled data is 10, 20, 30, 20, 20. The mean is still 20. Good.
Now look at the spread. The filled values have deviation 0, so they add nothing to the sum of squares, but they do increase n:
> Before: $\frac{100+0+100}{3-1}=100$, SD 10. After: $\frac{200}{5-1}=50$, SD 7.1.
The data looks <b>less variable than it really is</b>, and correlations get weaker as well. That is the price of this simple method. For skewed data use the median, and for categories the mode.
# Option 3: fill within groups
Use the mean of similar rows rather than of everybody.
> Missing height of a woman: use the average height of women (162), not of all people (169).
# Option 4: let a model guess
<b>KNN imputation:</b> find the k most similar rows and average their values. <b>Iterative imputation:</b> predict the column with holes from the other columns with a regression, and repeat until the values settle.
> The three most similar houses have 70, 74 and 78 m². The missing area is filled with $\frac{70+74+78}3=74$.
# Keep the information that it was missing
Sometimes the hole itself tells you something: no phone number given may mean a higher risk. Add an extra column which is 1 where the value was missing and 0 otherwise:
$$ m_i=\begin{cases}1&\text{if }x_i\text{ was missing}\\0&\text{otherwise}\end{cases}
# Do not cheat with the test set
Calculate the filling value from the <b>training data only</b>, then use that same number for the test data. If you used the mean of all the data, information from the test set would leak into training, and your score would look better than it really is.
> Training mean 20, test mean 26: fill holes in the test data with 20 as well.
`);
W('outliers',R`
An outlier is a value far away from the rest. To find it, we need a definition of "far". The catch is that an outlier changes the very ruler you measure it with.
Data: 10, 11, 12, 13, 14, 60.
# Rule 1: z-score
Measure the distance from the mean in standard deviations. Flag anything beyond 3:
$$ z=\frac{x-\bar x}s\qquad\text{flag if }|z|>3
> Mean $=120/6=20$. SD: the squared deviations are 100, 81, 64, 49, 36, 1600, total 1930, so $s=\sqrt{1930/5}=19.6$. For 60: $z=40/19.6=2.04$. <b>Not flagged!</b>
# Why did it fail?
The 60 pulled the mean up from 12 to 20 and blew up the SD from 1.6 to 19.6. The outlier hides itself by stretching the ruler. This is called <b>masking</b>. With small data sets, z can never even reach 3: its largest possible value is $\frac{n-1}{\sqrt n}$, which is 2.04 for n = 6.
# Rule 2: IQR fences
Use quartiles, which depend only on order, so one wild value cannot move them.
$$ \text{flag if }x<Q_1-1.5\,\text{IQR}\ \text{ or }\ x>Q_3+1.5\,\text{IQR}
> $Q_1=11.25$, $Q_3=13.75$, IQR = 2.5. Upper fence: $13.75+3.75=17.5$. 60 is flagged.
# Rule 3: modified z-score
Keep the z-score idea but replace both parts with robust ones. Instead of the mean use the median $\tilde x$. Instead of the SD use the <b>MAD</b>, the median of the distances from the median.
$$ M_i=\frac{0.6745\,(x_i-\tilde x)}{\text{MAD}}\qquad\text{flag if }|M_i|>3.5
The 0.6745 makes the scale match the ordinary z-score: for a normal distribution MAD = 0.6745 × SD.
> Median 12.5. Distances: 2.5, 1.5, 0.5, 0.5, 1.5, 47.5. Their median is 1.5. For 60: $M=\frac{0.6745\times47.5}{1.5}=21.4$. Clearly flagged.
# Outliers in several columns at once
Height 150 cm is normal, weight 95 kg is normal, but both together are unusual. Single-column rules cannot see that. Use Mahalanobis distance, Isolation Forest or LOF (see the anomaly detection topic).
# What to do with them
First find out why. <b>A mistake</b> (age 250): correct or remove it. <b>Real but extreme</b>: keep it, but soften its effect. You can cap it at, say, the 99th percentile (<b>winsorising</b>), take logs, or use the median and MAE instead of the mean and MSE. <b>The thing you are looking for</b> (fraud): then the outlier is the treasure.
> Capping at the upper fence: 60 becomes 17.5, and the mean falls from 20 to 12.9.
`);
W('feature-scaling',R`
Age runs from 0 to 100, income from 0 to millions. Many algorithms simply see bigger numbers and treat income as more important. Scaling puts all the columns on the same footing.
Ages: 20, 30, 40. Incomes: 20,000, 50,000, 80,000.
# See the problem
Distance between person 1 (20, 20000) and person 2 (30, 50000):
$$ d=\sqrt{(30-20)^2+(50000-20000)^2}=\sqrt{100+900000000}
> $=30000.002$. Age contributed almost nothing. If you measured income in lakhs instead, age would suddenly dominate. The units should not decide!
# Standardisation (z-score)
Two moves. Subtract the mean, so the centre is at 0. Divide by the SD, so the typical distance is 1.
$$ z=\frac{x-\mu}\sigma
Why does it work? Subtracting a constant shifts the mean to 0 and leaves the spread alone. Dividing by $\sigma$ divides the spread by $\sigma$, and $\sigma/\sigma=1$.
> Ages: mean 30, SD $\sqrt{(100+0+100)/3}=8.16$. z: −1.22, 0, 1.22. Incomes: mean 50,000, SD 24,495, and z is also −1.22, 0, 1.22. Now they count equally.
# Min-max scaling
Move the smallest value to 0 and squeeze the largest to 1:
$$ x'=\frac{x-x_{min}}{x_{max}-x_{min}}
Read it as "what fraction of the way from the smallest to the largest am I?"
> Age 30: $\frac{30-20}{40-20}=0.5$. The weakness: one age of 220 by mistake would squash everybody else to near 0.
# Robust scaling
If there are outliers, use the median and the IQR, which ignore them:
$$ x'=\frac{x-\text{median}}{\text{IQR}}
# Log transform
When values differ by factors (1,000, 10,000, 100,000), take logs. Equal <i>factors</i> become equal <i>steps</i>. Use $\log(1+x)$, because $\log0$ does not exist while $\log(1+0)=0$ is fine.
# Why it speeds up gradient descent
The gradient for a weight contains its feature value: slope = error × x. If x is in the ten-thousands, the slope is huge, so you need a tiny learning rate. But with that rate the age weight barely moves. The loss looks like a long narrow valley, and you zig-zag across it. After scaling it is a round bowl, and you walk straight to the bottom.
# Who needs it?
<b>Yes:</b> anything using distances (KNN, K-means, SVM), gradients (neural networks) or penalties (Ridge, Lasso), and also PCA. <b>No:</b> decision trees and forests, because "is income > 50,000?" is the same question at any scale.
# Learn from the training set only
Calculate $\mu$ and $\sigma$ on the training data and reuse the same two numbers for the test data.
> Training mean 30 and SD 8.16; a test person aged 50 becomes $\frac{50-30}{8.16}=2.45$. Do not calculate a new mean from the test set.
`);
W('encoding',R`
Models eat numbers, not words. Encoding turns categories such as "red" or "Mumbai" into numbers. The danger is that careless numbers tell the model things that are not true.
# Ordinal encoding: when there is an order
Replace each level by its position. Good if the order is real.
> Size: S = 1, M = 2, L = 3. True: S < M < L.
> Colour: red = 1, green = 2, blue = 3. Wrong: the model now believes that blue is three times red and that green is the average of red and blue.
# One-hot encoding: when there is no order
Make one column per category. Put a 1 in the matching column and 0 everywhere else. With K categories you get K columns.
> red = (1, 0, 0), green = (0, 1, 0), blue = (0, 0, 1). The distance between any two is $\sqrt{1^2+1^2}=\sqrt2$: all equally different, as it should be.
# The dummy variable trap
In each row, exactly one of the K columns is 1, so they always add up to 1:
$$ d_{red}+d_{green}+d_{blue}=1
But a linear model already has a column of 1s for its intercept. So one column can be calculated from the others, and there is no unique solution: you could add 5 to the intercept, subtract 5 from all three colour weights, and get the same predictions. The cure is to drop one column, which becomes the baseline.
> Keep green and blue only. Red is then (0, 0), and the weight of green means "how much more than red". Trees and regularised models do not mind keeping all K.
# Target encoding: when there are too many categories
One-hot with 5000 cities gives 5000 columns. Instead, replace each city by the average target there.
> City A: 50 houses with average price 80. Replace "A" by 80.
But a city with a single house selling for 500 would get 500, which is just luck. So mix the city's average with the overall average, trusting the city more when it has more data:
$$ \text{enc}(c)=\frac{n_c\,\bar y_c+m\,\bar y}{n_c+m}
$n_c$ = rows in the category, $\bar y_c$ = its average, $\bar y$ = overall average, m = a number you choose. It is a weighted mean, as if you added m imaginary average rows to each city.
> Overall average 100, m = 10. City A (n = 50, mean 80): $\frac{4000+1000}{60}=83.3$. City B (n = 1, mean 500): $\frac{500+1000}{11}=136$. The lucky 500 was pulled back strongly.
# Beware of leakage
The average contains the row's own answer. For a city with one row, the encoding simply <i>is</i> the answer (apart from smoothing)! So calculate each row's encoding from <b>other</b> rows only: split the data into folds, and for each fold use the averages of the remaining folds ("out-of-fold").
# Two more options
<b>Frequency encoding:</b> replace the category by how often it occurs. It needs no target, so it can't leak. <b>Embeddings:</b> for thousands of categories, a neural network learns a short list of numbers for each one, such that similar ones end up close together.
`);
W('feature-engineering',R`
Feature engineering means making better columns out of the ones you have. A simple model with the right feature often beats a complicated model with raw data, because you have already done the hard thinking for it.
# Ratios: remove size
A debt of 50,000 is terrible for one person and nothing for another. What matters is debt compared with income.
$$ \text{ratio}=\frac{\text{debt}}{\text{income}}
> A: 50 / 25 = 2.0 (two years of income, risky). B: 50 / 500 = 0.1 (easy). The debt column alone calls them equal.
# Squares: let a straight line bend
A linear model draws $\hat y=w_0+w_1x$, always straight. Add a new column containing $x^2$:
$$ \hat y=w_0+w_1x+w_2x^2
As a function of x it is a curve. But as far as the <i>weights</i> go it is still "weight × column, add up", so all the linear regression maths works unchanged. The computer does not care that the second column was made from the first.
> $\hat y=2+3x-0.5x^2$: at x = 0, 3, 6 it gives 2, 6.5, 2. It goes up and comes down again.
# Interactions: when things matter together
Sometimes the effect of one feature depends on another. Multiply the two columns:
$$ \hat y=w_0+w_1x_1+w_2x_2+w_3x_1x_2
Group the $x_1$ terms: $(w_1+w_3x_2)\,x_1$. So the slope for $x_1$ now changes with $x_2$.
> Advertising with $w_1=2$, $w_3=3$ and a festival flag $x_2$: on a normal day each rupee brings 2, on a festival day $2+3=5$.
# Clock time: bend it into a circle
As plain numbers, 23:00 and 01:00 are 22 apart, though they are only 2 hours apart. Put the hours on a clock face. A point on a circle has two coordinates, cosine and sine. A full turn is $2\pi$, and hour h is the fraction $h/24$ of it:
$$ \text{sin\_h}=\sin\frac{2\pi h}{24}\qquad \text{cos\_h}=\cos\frac{2\pi h}{24}
> 23:00 → (−0.259, 0.966), 01:00 → (0.259, 0.966), 12:00 → (0, −1). Distance from 23:00 to 01:00: 0.52. From 12:00 to 01:00: 1.98. Correct!
You need both columns: with the sine alone, 1:00 and 11:00 would look identical. The same works for weekdays (÷7) and months (÷12).
# Bins: group numbers
Turn age into "child / adult / senior". This lets a linear model treat groups differently, but it throws away detail within a group. Trees make their own bins, so they don't need it.
# Aggregates: summarise history
From a list of purchases, make one row per customer: count in the last 30 days, average amount, days since the last purchase.
> Purchases of 100, 300, 200 on days 5, 20, 28; today is day 30. Count 3, mean 200, days since last 2.
Use only what happened <b>before</b> the moment of prediction. If you predict on day 25, the purchase on day 28 must not be counted.
# Text
Simple but useful: number of words, number of capital letters, whether it contains "free". Then TF-IDF and embeddings, which have their own topics.
`);
W('train-test-cv',R`
A student who has already seen the exam questions gets full marks without understanding anything. A model tested on its own training data is that student. So hide some data, and test on that.
# Split once
Shuffle the rows and set some aside, commonly 20%. The model learns only from the rest. The <b>test set</b> is opened once, at the very end.
> 1000 rows: 800 to learn from, 200 for the final exam.
Why just once? If you try 50 models and keep the one with the best test score, you have chosen the one that was luckiest on those 200 rows. You need another, separate set for choosing: the <b>validation set</b>.
# One validation set is a matter of luck
With a small validation set the score depends on which rows happened to land there. Another shuffle gives another score. The solution is to repeat with different parts and average.
# K-fold cross-validation
Cut the training data into K equal pieces ("folds"). In round k, hide fold k, train on the other $K-1$ folds, and measure the error $L_k$ on the hidden fold. After K rounds each row has been tested exactly once, by a model that never saw it.
$$ \text{CV}=\frac{L_1+L_2+\dots+L_K}K=\frac1K\sum_{k=1}^KL_k
> 800 rows, K = 5: each round trains on 640 and tests on 160. Errors: 10, 12, 11, 9, 13. CV $=55/5=11$.
# How stable is it?
Also report the standard deviation of the fold errors.
> Deviations −1, 1, 0, −2, 2: $\sqrt{10/4}=1.58$. So "11 ± 1.6". A rival model with 10.8 ± 1.7 is not clearly better.
Usual choices are K = 5 or 10. Larger K means more training data per round, but also more rounds to compute.
# Then what?
CV is for <i>choosing</i> the model and its settings. Once chosen, train it again on all 800 rows, and only then use the 200 test rows.
# Special cases
<b>Rare classes:</b> with 5% positives, a random fold could contain almost none. <b>Stratified</b> K-fold keeps the same share in each fold.
<b>Time:</b> never shuffle. You must not use Friday to predict Monday. Train on months 1–3 and test on 4, then train on 1–4 and test on 5, and so on.
<b>Groups:</b> if one patient has 10 rows, keep them all in the same fold. Otherwise the model recognises the patient instead of the disease.
# The sneaky mistake: leakage
Everything that <i>learns</i> from the data must learn from the training folds only: means for scaling, filling values, encodings, feature selection. If you scale the whole data set first, the hidden fold has already influenced the mean. Use a Pipeline, which redoes these steps inside every round.
`);
W('bias-variance',R`
Why do models make mistakes? There are three reasons. They are too simple (bias), they are too nervous and copy random noise (variance), or the world itself is random (noise). The maths shows that the error is exactly the sum of these three.
Think of archers. Bias: all arrows land close together, but beside the target. Variance: arrows scattered all over the place.
# Describe the world
The true value follows some rule f, plus random noise that nobody can predict:
$$ y=f(x)+\varepsilon\qquad E[\varepsilon]=0,\ \text{Var}(\varepsilon)=\sigma^2
$\varepsilon$ is zero on average and has variance $\sigma^2$.
# Imagine many training sets
Another training set would give another model $\hat f$. So at a fixed point x, the prediction $\hat f(x)$ is itself random. Let $E[\hat f]$ be the average prediction over all possible training sets.
> The truth at some x is f = 10. Three training sets give predictions 6, 8, 7. The average is 7.
# The error splits: first remove the noise
We want the average squared error $E[(y-\hat f)^2]$. Put in $y=f+\varepsilon$ and expand:
$$ E[(f-\hat f+\varepsilon)^2]=E[(f-\hat f)^2]+2E[(f-\hat f)\,\varepsilon]+E[\varepsilon^2]
The middle term is 0, because $\varepsilon$ is 0 on average and has nothing to do with our model. The last term is $\sigma^2$. So the noise simply adds on.
# The add-and-subtract trick
In $f-\hat f$, insert the average prediction: subtract it and add it again. Nothing changes, but we get two meaningful pieces.
$$ f-\hat f=\underbrace{(f-E[\hat f])}_{\text{how far the average is off}}+\underbrace{(E[\hat f]-\hat f)}_{\text{how far this one is from the average}}
Square it: first² + second² + 2 × first × second. The first piece is a fixed number. The second is 0 on average, since deviations from an average cancel. So the mixed term disappears.
# The result
$$ \text{expected error}=\underbrace{(f-E[\hat f])^2}_{\text{bias}^2}+\underbrace{E\big[(\hat f-E[\hat f])^2\big]}_{\text{variance}}+\underbrace{\sigma^2}_{\text{noise}}
> Bias² $=(10-7)^2=9$. Variance $=\frac{(6-7)^2+(8-7)^2+(7-7)^2}3=0.67$. Check directly, without noise: $\frac{16+4+9}3=9.67=9+0.67$.
This model is steady but wrong: high bias, low variance.
# The tug of war
A more flexible model can follow the truth better, so bias falls. But it also follows the accidents of its particular training set, so variance rises. The sum is U-shaped, and the best model is at the bottom. The noise $\sigma^2$ remains whatever you do.
# How to tell which one you have
<b>Training error high and validation error about as high:</b> bias (underfitting). Use a more flexible model, better features, less regularisation. More data will not help.
<b>Training error low, validation error much higher:</b> variance (overfitting). Get more data, a simpler model, more regularisation, or average many models.
> Train 25%, validation 27%: bias. Train 1%, validation 20%: variance.
`);
