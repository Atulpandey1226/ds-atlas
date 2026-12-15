{
const acf=(x,K)=>{const m=P.mean(x),d=x.map(t=>t-m),den=P.sum(d.map(t=>t*t));return P.range(K+1).map(k=>P.sum(d.slice(k).map((t,i)=>t*d[i]))/den)};
T.push(
{id:'time-series-components',m:'ts',t:'Trend, seasonality and noise',
why:R`A time series is data in time order, where order matters. Most can be split into a <b>trend</b> (the long-run direction), <b>seasonality</b> (a pattern that repeats every week, month or year) and a <b>residual</b> (what is left: noise and surprises). Looking at the parts separately makes the series understandable and forecastable.`,
ex:R`<p>Monthly ice-cream sales: a rising trend as the business grows, peaks every summer, and random wiggles from weather and holidays. The residual is where you spot a genuinely unusual month.</p>`,
steps:[R`Estimate the trend with a centred moving average whose window equals the season length (12 for monthly data). Each season's ups and downs cancel inside the window.`,R`Subtract the trend: what is left is seasonality plus noise.`,R`Average the detrended values for each calendar month (all Januaries, all Februaries…): that is the seasonal pattern.`,R`Residual = observed − trend − seasonal.`,R`If the seasonal swings grow as the level grows, the model is multiplicative; take logs first and it becomes additive.`],
f:[R`y_t=T_t+S_t+R_t\ \ (\text{additive})\qquad y_t=T_t\times S_t\times R_t\ \ (\text{multiplicative})`],
code:R`from statsmodels.tsa.seasonal import seasonal_decompose
res = seasonal_decompose(sales, model="additive", period=12)
res.plot()`,
viz(box,P){const r=P.rng(7),eps=P.range(96).map(()=>P.randn(r));P.ctl(box,[{k:'tr',l:'Trend per month',min:-1,max:3,step:.1,v:1},{k:'s',l:'Seasonal swing',min:0,max:30,v:15},{k:'n',l:'Noise',min:0,max:15,step:.5,v:4}],(v,el,info)=>{
 const N=96,t=P.range(N),y=t.map(i=>100+v.tr*i+v.s*Math.sin(2*Math.PI*i/12)+v.n*eps[i]),tr=t.map(i=>i<6||i>N-7?null:(P.sum(y.slice(i-6,i+6))+P.sum(y.slice(i-5,i+7)))/24),det=y.map((x,i)=>tr[i]===null?null:x-tr[i]),sm=P.range(12).map(m=>{const a=det.filter((x,i)=>x!==null&&i%12===m);return P.mean(a)}),mm=P.mean(sm),seas=t.map(i=>sm[i%12]-mm),res=t.map(i=>tr[i]===null?null:y[i]-tr[i]-seas[i]);
 const ax=(k,d)=>({domain:d,gridcolor:C.grid,color:C.mut,zerolinecolor:'rgba(255,255,255,.2)',title:{text:k,font:{size:12}}});
 P.plot(el,[P.L(t,y,'observed',C.ink,{line:{width:1.5}}),P.L(t,tr,'trend',C.rose,{yaxis:'y2'}),P.L(t,seas,'seasonal',C.teal,{yaxis:'y3'}),P.L(t,res,'residual',C.dusk,{yaxis:'y4',mode:'markers',marker:{size:4,color:C.dusk}})],{showlegend:false,yaxis:ax('observed',[.76,1]),yaxis2:ax('trend',[.51,.74]),yaxis3:ax('seasonal',[.26,.49]),yaxis4:ax('residual',[0,.24]),xaxis:{title:'month'},margin:{l:60,r:10,t:10,b:40}});
 info.innerHTML=P.kv([['seasonal peak month',sm.indexOf(Math.max(...sm))+1],['residual SD',P.f(P.sd(res.filter(x=>x!==null)),2),1]]);
},{h:480})}},

{id:'smoothing',m:'ts',t:'Moving averages and exponential smoothing',
why:R`Smoothing removes noise so you can see, and forecast, the signal. A <b>simple moving average</b> gives the last w values equal weight. <b>Exponential smoothing</b> gives the newest value weight α and lets older weights fade geometrically, so it reacts faster with less memory. Holt's method adds a trend term; Holt–Winters adds seasonality.`,
ex:R`<p>Daily step counts jump around with weekends and rainy days. A 7-day average shows whether you are really getting more active this month.</p>`,
steps:[R`Data: 10, 12, 11, 15, 14.`,R`3-day moving average: day 3 = (10 + 12 + 11) / 3 = 11, day 4 = 12.67, day 5 = 13.33.`,R`Exponential smoothing with α = 0.5, starting at \(s_1=10\):`,R`\(s_2=0.5\times12+0.5\times10=11\); \(s_3=0.5\times11+0.5\times11=11\); \(s_4=13\); \(s_5=13.5\).`,R`Trade-off: bigger window or smaller α → smoother but slower to notice a real change (lag).`],
f:[R`\text{SMA}_t=\frac1w\sum_{i=0}^{w-1}y_{t-i}\qquad s_t=\alpha y_t+(1-\alpha)s_{t-1}`],
code:R`import pandas as pd
sma = s.rolling(7).mean()
ses = s.ewm(alpha=0.3, adjust=False).mean()`,
viz(box,P){const r=P.rng(4),N=120,sig=P.range(N).map(i=>50+10*Math.tanh((i-60)/8)+4*Math.sin(i/9)),y=sig.map(s=>s+5*P.randn(r));
P.ctl(box,[{k:'w',l:'Moving-average window',min:1,max:30,v:7},{k:'a',l:'Smoothing α',min:.02,max:1,step:.02,v:.3}],(v,el,info)=>{
 const t=P.range(N),sma=t.map(i=>i<v.w-1?null:P.mean(y.slice(i-v.w+1,i+1)));let s=y[0];const ses=y.map(x=>s=v.a*x+(1-v.a)*s),err=a=>Math.sqrt(P.mean(a.map((x,i)=>x===null?null:(x-sig[i])**2).filter(x=>x!==null)));
 P.plot(el,[P.S(t,y,'data',C.dusk,{marker:{size:4}}),P.L(t,sig,'true signal',C.ink,{line:{dash:'dot',width:1.5}}),P.L(t,sma,'moving average',C.teal),P.L(t,ses,'exponential smoothing',C.rose)],{xaxis:{title:'day'}});
 info.innerHTML=P.kv([['moving-average error',P.f(err(sma),2)],['exp. smoothing error',P.f(err(ses),2),1]]);
})}},

{id:'autocorrelation',m:'ts',t:'Autocorrelation and stationarity',
why:R`Autocorrelation is the correlation of a series with a lagged copy of itself. It reveals memory (today resembles yesterday) and seasonality (this month resembles the same month last year). Many models need a <b>stationary</b> series, one whose mean and variance do not drift; differencing (\(y_t-y_{t-1}\)) usually gets you there.`,
ex:R`<p>Hourly electricity demand has strong autocorrelation at lag 1 (one hour ago) and lag 24 (same hour yesterday). Those two lags are the first features any forecasting model should get.</p>`,
steps:[R`Series: 2, 4, 6, 4, 2, 4, 6, 4 (a cycle of length 4). Mean 4.`,R`Deviations: −2, 0, 2, 0, −2, 0, 2, 0. Sum of squares = 16.`,R`Lag 1: pair each deviation with the next: all products are 0 → \(r_1=0\).`,R`Lag 2: products (−2)(2), (2)(−2) … sum = −12 → \(r_2=-0.75\). Two steps apart the cycle is opposite.`,R`Lag 4: sum = 8 → \(r_4=0.5\). Four steps apart the cycle repeats: seasonality shows as a positive spike at the period.`,R`For an AR(1) process \(y_t=\phi y_{t-1}+\varepsilon_t\), the ACF decays like \(\phi^k\).`],
f:[R`r_k=\frac{\sum_{t=1}^{n-k}(y_t-\bar y)(y_{t+k}-\bar y)}{\sum_{t=1}^n(y_t-\bar y)^2}`],
code:R`from statsmodels.graphics.tsaplots import plot_acf, plot_pacf
from statsmodels.tsa.stattools import adfuller
plot_acf(y, lags=40); print(adfuller(y)[1])   # p < 0.05 suggests stationary`,
note:'Bars outside the dotted band are larger than chance would usually produce.',
viz(box,P){const r=P.rng(3),e=P.range(300).map(()=>P.randn(r));P.ctl(box,[{k:'phi',l:'Memory φ',min:-.95,max:.99,step:.01,v:.7},{k:'s',l:'Seasonality (period 12)',min:0,max:3,step:.1,v:0}],(v,[a,b],info)=>{
 let x=0;const y=e.map((t,i)=>(x=v.phi*x+t)+v.s*Math.sin(2*Math.PI*i/12)),ac=acf(y,36),k=P.range(37),band=1.96/Math.sqrt(y.length);
 P.plot(a,[P.L(P.range(300),y,'',C.teal,{line:{width:1.2}})],{showlegend:false,xaxis:{title:'time'}});
 P.plot(b,[P.B(k,ac,'ACF',k.map(i=>Math.abs(ac[i])>band&&i?C.rose:C.dusk)),P.L([0,36],[band,band],'',C.ink,{line:{dash:'dot',width:1}}),P.L([0,36],[-band,-band],'',C.ink,{line:{dash:'dot',width:1}})],{showlegend:false,xaxis:{title:'lag'},yaxis:{range:[-1,1]}});
 info.innerHTML=P.kv([['lag-1 autocorrelation',P.f(ac[1],3),1],['lag-12',P.f(ac[12],3)],['theory for lag 1 (no season)',P.f(v.phi,2)]]);
},{n:2,h:300})}},

{id:'arima-forecasting',m:'ts',t:'ARIMA and forecasting',
why:R`ARIMA(p, d, q) is the classic forecasting model. <b>AR</b>: the next value depends on the last p values. <b>I</b>: difference d times to remove trend. <b>MA</b>: it also depends on the last q forecast errors. Forecasts come with intervals that widen the further ahead you look. Always validate on the most recent data, never with a shuffled split.`,
ex:R`<p>A warehouse forecasts weekly orders 12 weeks ahead to plan staff. The model gives 1,240 orders next week (likely 1,150–1,330) and a much wider range for week 12. The plan should respect that widening uncertainty.</p>`,
steps:[R`Series with a trend: 100, 104, 109, 112, 118. Difference once (d = 1): 4, 5, 3, 6. Now no trend.`,R`Fit AR(1) on the differences around their mean of 4.5; suppose \(\phi=0.5\).`,R`Next difference = 4.5 + 0.5 × (6 − 4.5) = 5.25 → forecast 118 + 5.25 = 123.25.`,R`Following difference = 4.5 + 0.5 × 0.75 = 4.875 → forecast 128.1. Forecasts relax toward the average growth.`,R`Each step adds new uncertainty, so intervals widen. Choose p, d, q with ACF/PACF plots or by AIC (auto_arima), then check residuals look like noise.`],
f:[R`\Delta y_t=c+\sum_{i=1}^p\phi_i\,\Delta y_{t-i}+\sum_{j=1}^q\theta_j\,\varepsilon_{t-j}+\varepsilon_t\qquad \Delta y_t=y_t-y_{t-1}`],
code:R`from statsmodels.tsa.arima.model import ARIMA
m = ARIMA(train, order=(2, 1, 0)).fit()
fc = m.get_forecast(steps=24)
print(fc.predicted_mean, fc.conf_int(alpha=0.1))`,
note:'Sample monthly series. The model is fit on the solid history only; the last 24 months (dotted) were hidden and are shown to judge the forecast.',
viz(box,P){const r=P.rng(12),N=144;let e=0;const y=P.range(N).map(i=>{e=.6*e+3*P.randn(r);return 200+1.2*i+18*Math.sin(2*Math.PI*i/12)+e});
P.ctl(box,[{k:'p',l:'AR order p',min:1,max:14,v:13},{k:'d',l:'Differencing d',min:0,max:1,v:1},{k:'h',l:'Horizon (months)',min:1,max:24,v:24}],(v,el,info)=>{
 const H=24,tr=y.slice(0,N-H),z=v.d?tr.slice(1).map((x,i)=>x-tr[i]):tr.slice(),rows=[],tg=[];for(let t=v.p;t<z.length;t++){rows.push([1,...P.range(v.p).map(k=>z[t-1-k])]);tg.push(z[t])}
 const w=P.lstsq(rows,tg,1e-6),res=tg.map((t,i)=>t-P.sum(rows[i].map((x,j)=>x*w[j]))),g=P.rng(2),paths=[],sim=noise=>{const zz=z.slice(),out=[];let last=tr[tr.length-1];for(let k=0;k<v.h;k++){const nz=w[0]+P.sum(P.range(v.p).map(j=>w[j+1]*zz[zz.length-1-j]))+(noise?res[Math.floor(g()*res.length)]:0);zz.push(nz);last=v.d?last+nz:nz;out.push(last)}return out};
 const fc=sim(false);for(let s=0;s<300;s++)paths.push(sim(true));const lo=P.range(v.h).map(k=>P.q(paths.map(p=>p[k]),.05)),hi=P.range(v.h).map(k=>P.q(paths.map(p=>p[k]),.95)),fx=P.range(v.h).map(k=>N-H+k),mae=P.mean(fc.map((f,k)=>Math.abs(f-y[N-H+k])));
 P.plot(el,[P.L(fx.concat([...fx].reverse()),hi.concat([...lo].reverse()),'90% interval',C.rose,{fill:'toself',fillcolor:'rgba(255,143,163,.18)',line:{width:0}}),P.L(P.range(N-H),tr,'history',C.teal,{line:{width:1.8}}),P.L(P.range(H).map(k=>N-H+k),y.slice(N-H),'what actually happened',C.ink,{line:{dash:'dot',width:1.5}}),P.L(fx,fc,'forecast',C.rose)],{xaxis:{title:'month',range:[60,N]}});
 info.innerHTML=P.kv([['forecast error (MAE)',P.f(mae,1),1],['interval width at end',P.f(hi[v.h-1]-lo[v.h-1],1)],['model','ARIMA('+v.p+', '+v.d+', 0)']]);
})}}
);
}
