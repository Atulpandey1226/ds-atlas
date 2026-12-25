W('time-series-components',R`
Ice cream sales over the years look complicated, but there are just three layers on top of one another: a slow direction (trend), a pattern that repeats every year (season), and random wobbling (noise). Peel them apart, and each one is simple.
Quarterly sales for two years: 110, 99, 93, 122, 126, 115, 109, 138.
# Added or multiplied?
$y_t$ is the value at time t. If summer always brings <b>50 more</b>, the parts are added. If it always brings <b>20% more</b>, so that the swings grow with the level, they are multiplied:
$$ y_t=T_t+S_t+R_t\qquad\text{or}\qquad y_t=T_t\times S_t\times R_t
The log turns the second into the first, because $\log(a\times b)=\log a+\log b$. So we only need to know how to do the additive one.
# Find the trend: average the season away
Average exactly one full year. Each quarter is then in it once, good and bad ones cancel, and only the level remains.
There is one snag: the middle of 4 quarters lies <i>between</i> two quarters. So take 5 values and let the two outer ones, which are the same quarter in two different years, count half each:
$$ T_t=\frac{\frac12y_{t-2}+y_{t-1}+y_t+y_{t+1}+\frac12y_{t+2}}4
> For the 3rd quarter: $\frac{55+99+93+122+63}4=\frac{432}4=108$. For the 4th: $\frac{49.5+93+122+126+57.5}4=112$. Then 116 and 120. The trend rises by 4 each quarter.
For the first two and the last two there are not enough neighbours, so there is no trend value.
# Remove the trend
$$ y_t-T_t=S_t+R_t
> Q3: $93-108=-15$. Q4: $122-112=+10$. Q1: $126-116=+10$. Q2: $115-120=-5$.
# Find the season: average the same quarters
Take all the Q1 values together and average them, then all the Q2 values, and so on. The noise averages out and the pattern stays.
$$ S_{Q1}=\text{average of all }(y_t-T_t)\text{ in a first quarter}
> We have one of each: Q1 +10, Q2 −5, Q3 −15, Q4 +10. Their sum is 0, as it should be.
If they do not add to 0, subtract their average from each. Otherwise a part of the level would hide in the season.
# What is left is noise
$$ R_t=y_t-T_t-S_t
> Here it is 0 everywhere, because the example was built without noise. In real data, look at a plot of $R_t$. It should be shapeless. If you still see a pattern, the model has missed something.
# Forecast: put the layers back together
Continue the trend, then add the right season.
> Next Q1: the trend goes 116, 120, 124, 128, <b>132</b>. Plus the Q1 season +10: forecast <b>142</b>.
For real work use <b>STL</b>, which does the same but copes with outliers and with seasons that slowly change.
`);
W('smoothing',R`
Daily numbers jump around. To see the real level, average the recent values. The only question is how much the older ones should count. Exponential smoothing has an elegant answer: a little less for each step back in time.
Data: 10, 12, 14, 11.
# Moving average: the last k count equally
$$ \hat y_{t+1}=\frac{y_t+y_{t-1}+\dots+y_{t-k+1}}k
> k = 3: $\frac{11+14+12}3=12.33$ is the forecast for tomorrow.
Large k: very smooth, but slow to notice change. A strange feature: a value counts fully for 3 days, and then suddenly not at all.
# A gentler idea
Keep one number, the current <b>level</b> $\ell$. When a new value arrives, mix the two:
$$ \ell_t=\alpha\,y_t+(1-\alpha)\,\ell_{t-1}
$\alpha$ ("alpha") lies between 0 and 1: how much do you trust the new value compared with what you believed so far? Tomorrow's forecast is simply the current level.
> $\alpha=0.5$, start with $\ell_1=10$.
> $\ell_2=0.5(12)+0.5(10)=11$. $\ \ell_3=0.5(14)+0.5(11)=12.5$. $\ \ell_4=0.5(11)+0.5(12.5)=11.75$.
> Forecast: 11.75.
# Look at it as learning from mistakes
Rearrange the formula: $\alpha y_t+\ell_{t-1}-\alpha\ell_{t-1}$. Take $\alpha$ out:
$$ \ell_t=\ell_{t-1}+\alpha\,(y_t-\ell_{t-1})
In words: new = old + a part of the surprise. The same idea is found in gradient descent.
> $12.5+0.5(11-12.5)=11.75$. Same result.
# Where is the "exponential"?
$\ell_{t-1}$ itself contains $y_{t-1}$ and $\ell_{t-2}$. Put its formula in, and again, and again:
$$ \ell_t=\alpha y_t+\alpha(1-\alpha)y_{t-1}+\alpha(1-\alpha)^2y_{t-2}+\dots
Each step back multiplies the weight by another $(1-\alpha)$. So all of the past is in there, but it fades away.
> $\alpha=0.5$: weights 0.5, 0.25, 0.125, and 0.125 for the start. $0.5(11)+0.25(14)+0.125(12)+0.125(10)=11.75$. Right again.
# Choosing α
Near 1: reacts immediately, but also to every accident. Near 0: calm, but late. Try several values, make one-step forecasts through the past, and take the $\alpha$ with the smallest squared error.
# If there is a trend: Holt
Simple smoothing always lags behind when values keep rising. So keep a second number: the slope b, "how much is added per step". Smooth it in the same way:
$$ \ell_t=\alpha y_t+(1-\alpha)(\ell_{t-1}+b_{t-1})\qquad b_t=\beta(\ell_t-\ell_{t-1})+(1-\beta)b_{t-1}
The old level is first moved on by one slope, since that is what we expected. The forecast h steps ahead goes on in a straight line:
$$ \hat y_{t+h}=\ell_t+h\,b_t
> Level 20, slope 2, new value 24, $\alpha=\beta=0.5$: $\ell=0.5(24)+0.5(22)=23$. $b=0.5(3)+0.5(2)=2.5$. In 1 step: 25.5. In 3 steps: 30.5.
# With seasons too: Holt–Winters
A third set of numbers, one per season (12 for months), each smoothed in the same way. The forecast is level + h × slope + the matching season.
`);
W('autocorrelation',R`
Does today depend on yesterday? Take the series, make a copy, shift it by one day, and calculate the correlation between the two. Do it for every shift, and you can see the memory of the series.
Data: 2, 4, 6, 4, 2, 4, 6, 4. The mean is 4.
# Shift by k
"Lag k" means: compare each value with the one k steps later. The last k values have no partner.
> Lag 2 pairs: (2, 6), (4, 4), (6, 2), (4, 4), (2, 6), (4, 4).
# Correlation with yourself
As in ordinary correlation: multiply the deviations from the mean and add. Divide by the total variation, so the result lies between −1 and 1:
$$ r_k=\frac{\sum_{t=1}^{n-k}(y_t-\bar y)(y_{t+k}-\bar y)}{\sum_{t=1}^n(y_t-\bar y)^2}
There is just one mean and one variation, since both series are really the same one.
> Deviations: −2, 0, 2, 0, −2, 0, 2, 0. Bottom: $4+4+4+4=16$.
> Lag 1: each product contains a 0, so $r_1=0$.
> Lag 2: $(-2)(2)+0+(2)(-2)+0+(-2)(2)+0=-12$, so $r_2=-0.75$: two steps later it is the opposite.
> Lag 4: $(-2)(-2)+0+(2)(2)+0=8$, so $r_4=0.5$: the pattern repeats every 4 steps.
# Real or luck?
Even pure noise gives small non-zero values. For n values they usually stay inside this band:
$$ \pm\frac2{\sqrt n}
Bars sticking out of the band are worth a look. (About 1 in 20 does so by accident.)
> n = 100: ±0.2. With our 8 values it is ±0.71, so only lag 2 stands out.
# How memory fades: AR(1)
Suppose each value is a part of the last one plus something new: $y_t=\phi y_{t-1}+\varepsilon_t$. Then yesterday's effect is $\phi$, that of the day before is $\phi$ of $\phi$, and so on:
$$ r_k=\phi^k
> $\phi=0.8$: 0.8, 0.64, 0.51, 0.41, … a gentle slope down to 0.
# Direct or indirect? The PACF
In that example, today is related to the day before yesterday ($r_2=0.64$), but only <i>through</i> yesterday. The partial autocorrelation takes away everything explained by the steps between. For lag 2:
$$ \text{PACF}_2=\frac{r_2-r_1^2}{1-r_1^2}
> $\frac{0.64-0.8^2}{1-0.64}=0$. No direct link. For AR(1), only the first PACF bar is non-zero.
# Reading the two plots
<b>PACF stops after p bars, ACF fades slowly:</b> an AR(p) model. <b>ACF stops after q bars, PACF fades slowly:</b> an MA(q) model. <b>Spikes at 12, 24, 36:</b> a yearly season in monthly data. <b>ACF stays high for ages:</b> there is a trend. Take differences first, then look again.
# After modelling
What the model leaves over should have no memory at all. If bars still stick out there, something predictable is left in the data. The <b>Ljung–Box test</b> checks many lags at once: a small p-value means that there is still structure.
`);
W('arima-forecasting',R`
ARIMA forecasts a series from its own past, using three simple ideas: look at changes instead of levels (I), carry on part of the last value (AR), and learn from the last surprise (MA).
# I: first make it steady
A model can only learn rules that stay the same. If sales keep rising, their average changes all the time. But the daily <i>change</i> may be steady. So take differences:
$$ y'_t=y_t-y_{t-1}
> 10, 13, 17, 20, 24 becomes 3, 4, 3, 4. The rise is gone; it moves around 3.5.
Usually once is enough (d = 1). "Steady" means the same mean, the same spread and the same memory at all times. The technical word is <b>stationary</b>.
# AR: part of the past carries on
A warm day is usually followed by a warm one. The value is a constant plus a part of the previous one, plus a random surprise $\varepsilon_t$:
$$ y_t=c+\phi_1y_{t-1}+\varepsilon_t
It is just a linear regression whose features are your own earlier values. AR(p) uses the last p of them.
> c = 2, $\phi=0.6$, today 8. The best guess for the surprise is 0, so tomorrow: $2+0.6\times8=6.8$. For the next day use this forecast as input: $2+0.6\times6.8=6.08$. Then 5.65.
# Where do the forecasts go?
They approach a fixed value. At that value $\mu$ nothing changes any more: $\mu=c+\phi\mu$. Solve for $\mu$:
$$ \mu=\frac c{1-\phi}
> $\frac2{0.4}=5$. And 8, 6.8, 6.08, 5.65 indeed head for 5.
This only works if $|\phi|<1$. Otherwise the effect of the past grows instead of fading.
# MA: learn from the last surprise
$$ y_t=c+\varepsilon_t+\theta_1\varepsilon_{t-1}
$\varepsilon_{t-1}$ is yesterday's error: what really happened minus what was predicted. A part of it still has an effect today.
> c = 10, $\theta=0.5$. Yesterday we predicted 12 and got 15, so the surprise was 3. Today: $10+0.5\times3=11.5$. The day after: just 10, since we don't know any later surprise.
Don't confuse this with a "moving average" for smoothing. It only shares the name.
# All together: ARIMA(p, d, q)
p = how many past values, d = how many times differenced, q = how many past surprises. After forecasting the changes, add them up to get back to the level.
> ARIMA(1, 1, 0) with c = 1, $\phi=0.5$. Last level 20, last change 4.
> Next change: $1+0.5\times4=3$, level <b>23</b>. Then $1+0.5\times3=2.5$, level <b>25.5</b>. Then 2.25, level <b>27.75</b>.
# How to choose p, d and q
d: difference until the plot no longer shows a trend. p: number of clear bars in the PACF. q: number of clear bars in the ACF. Or try several and compare:
$$ \text{AIC}=2k-2\ln L
k is the number of parameters (a penalty), and $\ln L$ says how well it fits (a reward). Smaller is better. Compare only models with the same d.
> Model A: k = 2, $\ln L=-100$: 204. Model B: k = 5, $\ln L=-98.5$: 207. B fits a little better, but not enough to justify three more parameters. A wins.
# Check
The remaining errors should look like pure noise: no pattern, no bars in the ACF. And test it honestly: hide the last months, forecast them, and compare with "same as last year". If ARIMA can't beat that, use the simple method.
`);
