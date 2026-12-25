W('k-means',R`
Sort points into k groups without anybody telling you the right answer. The rule: every group has a centre, and every point should be close to the centre of its own group. The algorithm just repeats two easy steps until nothing changes.
Points: A(1, 1), B(2, 1), C(4, 3), D(5, 4), and k = 2 groups.
# What do we want to make small?
Take a point, measure its squared distance to the centre of its group. Do that for every point and add everything up. A small total means tight groups.
$$ \text{WCSS}=\sum_{j=1}^k\ \sum_{x\in C_j}\|x-\mu_j\|^2
Read it from the inside out. $\|x-\mu_j\|^2$: squared distance from point x to centre $\mu_j$. Inner sum: over all the points x in group $C_j$. Outer sum: over all k groups. The name means "within-cluster sum of squares".
> Squared distance from C(4, 3) to a centre at (2, 1): $(4-2)^2+(3-1)^2=8$. No root is needed: whoever is nearest is also nearest in squares.
# Step 1: start somewhere
Choose k starting centres, for example two of the points.
> $\mu_1=A=(1,1)$ and $\mu_2=B=(2,1)$. A poor start on purpose.
# Step 2: each point joins its nearest centre
If the centres stay where they are, the total is smallest when every point picks the closest one. That is obvious: each point then pays its smallest possible price.
> A: 0 to centre 1. B: 0 to centre 2. C: 13 or 8, joins 2. D: 25 or 18, joins 2.
> Groups {A} and {B, C, D}. Total $=0+0+8+18=26$.
# Step 3: each centre moves to the average of its points
$$ \mu_j=\frac1{|C_j|}\sum_{x\in C_j}x
$|C_j|$ is the number of points in the group. Average the x-coordinates, and average the y-coordinates.
> $\mu_1=(1,1)$, $\mu_2=\left(\frac{2+4+5}3,\frac{1+3+4}3\right)=(3.67,2.67)$. Total now 9.33.
# Why exactly the average?
We look for the m that makes $\sum(x-m)^2$ smallest. Differentiate with respect to m (chain rule, the inside gives −1) and set to 0:
$$ -2\sum(x-m)=0\ \Rightarrow\ \sum x=n\,m\ \Rightarrow\ m=\frac{\sum x}n
That is the mean! It is where the name k-<b>means</b> comes from. (The two coordinates can be handled separately.)
# Repeat until nobody moves
> Assign: B is 1 from $\mu_1$ and 5.56 from $\mu_2$, so B changes to group 1. C and D stay. Groups {A, B} and {C, D}. Total 4.78.
> Update: $\mu_1=(1.5,1)$, $\mu_2=(4.5,3.5)$. Total 1.5.
> Assign again: nobody changes. Finished.
# Does it always stop?
Look at the totals: 26, 9.33, 4.78, 1.5. Neither step can ever make it larger. And there are only so many ways to divide the points. So it must stop.
But it may stop at a mediocre solution if the start was unlucky. So run it 10 times from different starts and keep the lowest total. <b>k-means++</b> helps by choosing starting centres that are far apart.
# Choosing k
The total always falls as k grows. With as many groups as points it is 0, which is useless. Plot it against k and look for the bend, the "elbow", after which extra groups hardly help.
> k = 1: 16.75. k = 2: 1.5. k = 3: 0.5. The big drop is at 2, so k = 2.
Scale the features first, since everything depends on distance. And K-means expects round groups of similar size; for bananas or rings use DBSCAN.
`);
W('hierarchical-clustering',R`
Build a family tree of the data. In the beginning every point lives alone. Then the two closest move together, then the next closest, until everybody is in one family. Afterwards you decide at which level to cut the tree.
Five numbers on a line: 1, 2, 6, 8, 15.
# Start: everybody alone, all distances
With n points there are $\frac{n(n-1)}2$ pairs. Calculate them all.
> 10 pairs. The smallest is $|2-1|=1$.
# Merge the closest pair
Join them and write down the distance at which it happened. This is the <b>height</b> in the tree.
> {1, 2} at height 1. The next smallest is $|8-6|=2$, so {6, 8} at height 2.
# The real question: how far apart are two groups?
Between points, distance is clear. Between groups you need a rule, called the <b>linkage</b>.
<b>Single:</b> the closest pair. <b>Complete:</b> the farthest pair. <b>Average:</b> the mean over all pairs.
$$ d_{single}=\min_{a\in A,\,b\in B}d(a,b)\qquad d_{complete}=\max_{a\in A,\,b\in B}d(a,b)
> Between {1, 2} and {6, 8} the pairs are 5, 7, 4, 6. Single: 4. Complete: 7. Average: 5.5.
Single linkage easily makes long chains, since one bridge of close points is enough to join two groups. Complete linkage makes compact ones.
# Ward's rule: which merge does the least harm?
Think as in K-means: each group has a sum of squared distances to its own mean. Merging always makes the total larger. Choose the pair for which it grows the least. That growth can be calculated directly:
$$ \Delta=\frac{|A|\,|B|}{|A|+|B|}\ \|\mu_A-\mu_B\|^2
$|A|$ is the size of the group and $\mu_A$ its mean. Far-apart means cost a lot, and so does merging two large groups.
> {1, 2} mean 1.5 and {6, 8} mean 7: $\frac{2\times2}4\times5.5^2=30.25$. {6, 8} and {15}: $\frac{2\times1}3\times8^2=42.7$. So the first pair is merged.
Ward is the usual default.
# Go on until one group is left
> With single linkage: heights 1, 2, then {1, 2} with {6, 8} at 4, and finally 15 at $15-8=7$.
# Cut the tree
The drawing is called a <b>dendrogram</b>. Draw a horizontal line at height h. Every branch it crosses is one cluster. A good place is where the vertical lines are long, because there the next merge would join things that are far apart.
> Cut at 3: three groups {1, 2}, {6, 8}, {15}. Cut at 5: two groups, {1, 2, 6, 8} and {15}.
You did not have to choose k beforehand. That is the great advantage over K-means.
# The price
All pair distances must be stored, and that grows with the square of n.
> 1,000 points: about 500,000 distances. 100,000 points: 5 billion. So it is for small and medium data.
`);
W('dbscan',R`
A cluster is a crowd: a place where points stand close together. Empty space separates crowds, and people standing alone belong to nobody. DBSCAN finds crowds of any shape, and it finds the loners too.
Points on a line: 1, 1.5, 2, 3, 8, 8.4, 8.9, 14. Settings: ε = 1 and MinPts = 3.
# Two settings
$\varepsilon$ ("epsilon"): how far does a point look around itself? <b>MinPts</b>: how many points must it see to call it a crowd?
# Count the neighbours
The neighbourhood of p is everything within distance $\varepsilon$, including p itself:
$$ N_\varepsilon(p)=\{\,q:\ d(p,q)\le\varepsilon\,\}
Read: "the set of all q for which the distance to p is at most $\varepsilon$".
> Point 2 sees 1, 1.5, 2, 3: that is 4. Point 1 sees 1, 1.5, 2: 3. Point 3 sees 2, 3: 2. Point 14 sees only itself: 1.
# Three kinds of points
<b>Core:</b> sees at least MinPts points, so it stands inside a crowd.
<b>Border:</b> sees too few itself, but stands next to a core point, at the edge of the crowd.
<b>Noise:</b> neither. A loner.
$$ p\text{ is core if }\ |N_\varepsilon(p)|\ge\text{MinPts}
> Core: 1, 1.5, 2, 8, 8.4, 8.9. Border: 3 (only 2 neighbours, but next to core point 2). Noise: 14.
# Let the crowds grow
Start at any core point. Everybody it sees joins its cluster. If one of those is also core, everybody <i>it</i> sees joins too, and so on, like a rumour spreading. Border points hear the rumour but do not pass it on.
> From 1: it sees 1.5 and 2. From 2: it sees 3. Point 3 is border, so it ends there. Cluster 1 = {1, 1.5, 2, 3}. Cluster 2 = {8, 8.4, 8.9}. 14 stays noise.
The rumour follows any path, so clusters may be bananas, rings or snakes. And nobody told it that there are two clusters.
# Choosing MinPts and ε
For MinPts, a rule of thumb is 2 × the number of dimensions, and at least 3.
For $\varepsilon$, let the data speak: for every point calculate the distance to its MinPts-th nearest neighbour, sort these, and plot them. Inside crowds they are small. Where the curve suddenly shoots up, the loners begin. Take $\varepsilon$ at that bend.
> Too small: everything is noise. Too large: everything is one cluster. With ε = 5 our two groups would merge, since the gap from 3 to 8 is 5.
# Weak spot
There is one $\varepsilon$ for the whole map. If one crowd is dense and the other loose, no single value suits both. <b>HDBSCAN</b> solves this by trying all values of $\varepsilon$. Scale your features first, since this is about distances again.
`);
W('gaussian-mixture',R`
Heights of adults: a mixture of two bell curves, one for women and one for men. You only see the heights, not who is who. A Gaussian mixture finds the bells again, and says for each person "70% this group, 30% that one".
Data on a line: 0, 1, 3, 5. Starting guess: bells at $\mu_1=0$ and $\mu_2=4$, both with variance 1 and share 0.5.
# The model: a sum of bells
First a group is chosen, group j with probability $\pi_j$. Then a value is drawn from its bell curve. The total density adds up all the groups:
$$ p(x)=\sum_{j=1}^k\pi_j\ \mathcal N(x\mid\mu_j,\sigma_j^2)
$\pi_j$ ("pi", here not 3.14) is the share of group j; all shares add to 1. $\mathcal N(x\mid\mu_j,\sigma_j^2)$ is the height of the j-th bell at x.
# A chicken-and-egg problem
If we knew who belongs to which bell, we could just calculate the mean and variance of each group. If we knew the bells, we could work out who belongs where. We know neither. The solution is to guess, and then improve both in turn. This is called <b>EM</b>.
# E-step: who probably belongs where?
Bayes' theorem. How strongly does bell j claim the point x, compared with all bells together?
$$ r_{ij}=\frac{\pi_j\,\mathcal N(x_i\mid\mu_j,\sigma_j^2)}{\sum_l\pi_l\,\mathcal N(x_i\mid\mu_l,\sigma_l^2)}
$r_{ij}$ is the <b>responsibility</b> of bell j for point i. For each point they add up to 1.
> For x = 1: bell 1 has height 0.242 there, bell 2 only 0.0044. $r=\frac{0.5\times0.242}{0.5\times0.242+0.5\times0.0044}=0.982$.
> All points, share for bell 1: x = 0: 1.000, x = 1: 0.982, x = 3: 0.018, x = 5: 0.000.
# M-step: move the bells
Now calculate the mean as usual, but each point counts only with its share. First, how many points does bell j have in total?
$$ N_j=\sum_ir_{ij}\qquad \pi_j=\frac{N_j}n\qquad \mu_j=\frac1{N_j}\sum_ir_{ij}\,x_i
> $N_1=1.000+0.982+0.018+0.000=2.0$, so $\pi_1=0.5$.
> $\mu_1=\frac{0(1.000)+1(0.982)+3(0.018)+5(0)}{2.0}=0.52$. In the same way $\mu_2=3.98$.
The variance works the same way, as a weighted average of squared distances from the new mean:
$$ \sigma_j^2=\frac1{N_j}\sum_ir_{ij}\,(x_i-\mu_j)^2
In several dimensions this becomes a covariance matrix, so the bells may be stretched and tilted.
# Repeat
E, M, E, M, … Every round makes the data more likely (or leaves it equal), so it settles down. As with K-means, it may settle at a poor solution. Start several times.
# How is it related to K-means?
K-means also alternates "assign" and "update". But there each point belongs 100% to one group. Here the assignment is soft. Shrink all bells to the same tiny width, and the shares become 0 or 1: that is K-means.
# How many bells?
More bells always fit better, so there must be a penalty for the number of parameters p:
$$ \text{BIC}=-2\ln L+p\,\ln n
The first part falls when the fit is better, and the second rises with more parameters. Take the k with the lowest BIC.
> n = 100. Two bells: $\ln L=-210$, p = 5: $420+23.0=443.0$. Three bells: $\ln L=-207$, p = 8: $414+36.8=450.8$. Two bells win.
`);
W('pca',R`
Photograph a fish. From the side you recognise it at once; from the front you see only a circle. PCA searches for the best camera angle: the direction in which the data is most spread out, because there it shows the most.
Data: (1, 1), (2, 3), (3, 2), (4, 4).
# Move the centre to zero
We care about the spread, not about where the cloud is. So subtract each column's mean.
> Both means are 2.5. New points: (−1.5, −1.5), (−0.5, 0.5), (0.5, −0.5), (1.5, 1.5).
# Describe the spread: the covariance matrix
On the diagonal: how much each feature varies. Off the diagonal: how they move together. With the centred data as table $X_c$, all of these at once are:
$$ \Sigma=\frac1{n-1}X_c^TX_c
> Variance of each: $\frac{2.25+0.25+0.25+2.25}3=1.667$. Covariance: $\frac{2.25-0.25-0.25+2.25}3=1.333$.
> $\Sigma=\begin{bmatrix}1.667&1.333\\1.333&1.667\end{bmatrix}$.
# The spread along any direction
Choose a direction v of length 1. The position of a point along it is the dot product $x\cdot v$ (its shadow). The variance of all those shadows turns out to be:
$$ \text{variance along }v=v^T\Sigma\,v
> Along the first axis, v = (1, 0): 1.667. Along the diagonal, $v=(0.707,0.707)$: $0.5(1.667+1.333+1.333+1.667)=3.0$. The diagonal is a much better camera angle.
# Find the very best direction
We want the largest $v^T\Sigma v$, but only with arrows of length 1 (otherwise just make v longer). A maximum with a condition is solved with a <b>Lagrange multiplier</b>: subtract $\lambda$ × (condition), then set the derivative to 0:
$$ \frac{\partial}{\partial v}\big[v^T\Sigma v-\lambda(v^Tv-1)\big]=2\Sigma v-2\lambda v=0\ \Rightarrow\ \Sigma v=\lambda v
That is exactly the definition of an <b>eigenvector</b>! So the best directions are the eigenvectors of the covariance matrix.
And how large is the variance there? Put it in: $v^T\Sigma v=v^T(\lambda v)=\lambda\,v^Tv=\lambda$. <b>The eigenvalue is the variance.</b>
> A matrix of the form $\begin{bmatrix}a&b\\b&a\end{bmatrix}$ has eigenvalues $a+b$ and $a-b$: 3.0 and 0.333, with directions (1, 1)/√2 and (1, −1)/√2.
# Sort them
The direction with the largest eigenvalue is principal component 1 (PC1). The next is PC2, always at right angles to it, and so on. What share of the total spread does each one hold?
$$ \text{share}_j=\frac{\lambda_j}{\lambda_1+\lambda_2+\dots}
> PC1: $\frac3{3.333}=90\%$. PC2: 10%.
# Throw the rest away
Keep only the first k directions, enough for about 90–95%. The new coordinates are the dot products with them:
$$ Z=X_cV_k
> With PC1 only: (−1.5, −1.5) → $-3\times0.707=-2.12$; the two middle points → 0; the last → 2.12. Two columns have become one, and 90% of the information is still there. (Check: their variance is $\frac{4.5+4.5}3=3.0$.)
# Before you start
If one feature is in metres and another in rupees, the one with the big numbers wins automatically. So standardise first. And PCA only finds straight directions. For curved shapes, try t-SNE or UMAP.
`);
W('tsne-umap',R`
Data with 50 columns cannot be drawn. t-SNE makes a flat map in which neighbours stay neighbours. To do so, it turns distances into "how likely are we friends?", once in the original space and once on the map, and then moves the map points until the two agree.
One point i has three others at distances 1, 2 and 5.
# From distance to friendship
Put a bell curve around point i. Close points get a large value, distant ones almost nothing:
$$ e^{-d^2/2\sigma_i^2}
> With $\sigma=1$: distance 1 gives 0.607, distance 2 gives 0.135, distance 5 gives 0.000004.
Divide by the total, so that they add up to 1. Now they are probabilities: "if i picks a friend, who will it be?"
$$ p_{j\mid i}=\frac{e^{-\|x_i-x_j\|^2/2\sigma_i^2}}{\sum_{k\ne i}e^{-\|x_i-x_k\|^2/2\sigma_i^2}}
> Total 0.742. Probabilities: 0.82, 0.18, 0.00.
# How wide should the bell be? Perplexity
In a dense area a narrow bell is right, in an empty one a wide bell. So each point gets its own $\sigma_i$. You only say how many friends each point should have, roughly. That is the <b>perplexity</b>, 2 to the power of the entropy:
$$ \text{perplexity}=2^{H(p_i)}
> Two equally likely friends: entropy 1 bit, $2^1=2$. Our 0.82 / 0.18: entropy 0.685, $2^{0.685}=1.6$ friends.
Common values are 5 to 50. The computer finds the $\sigma_i$ that fits.
# Make it mutual
i may like j more than j likes i. Take the average, and divide by n so that all pairs together add to 1:
$$ p_{ij}=\frac{p_{j\mid i}+p_{i\mid j}}{2n}
# Friendship on the map
Every point gets a position $y_i$ on the map, at first at random. Again we turn distances into friendships, but with another curve:
$$ q_{ij}=\frac{(1+\|y_i-y_j\|^2)^{-1}}{\text{total over all pairs}}
Why not the bell curve again? On a flat map there is much less room than in 50 dimensions, and everything would be crammed into the middle. This curve (Student-t) falls off more slowly. So points that are moderately different may sit far apart on the map without a penalty.
> At distance 3: bell 0.011, t-curve $\frac1{1+9}=0.1$.
# Move the points until both agree
The mismatch is measured by the KL divergence:
$$ KL(P\|Q)=\sum_{i\ne j}p_{ij}\log\frac{p_{ij}}{q_{ij}}
Where $p_{ij}$ is large (true friends) but $q_{ij}$ is small (far apart on the map), it becomes expensive. In the opposite case it hardly costs anything. So t-SNE takes care of close neighbours, and less of large distances. Then it is ordinary gradient descent on the positions: friends attract, everybody else repels.
# UMAP in short
The same idea with different ingredients: connect each point to its k nearest neighbours in a network, give the links strengths between 0 and 1, and arrange the map so that the links fit, using a cross-entropy loss. It is much faster and usually keeps the big picture better.
# How to read the map, and how not to
You may believe: "these points are neighbours". You should <b>not</b> believe the size of the clusters, nor the distance between clusters. Another perplexity or another random start gives another picture, so try several. Use it to look at data, not as input for further calculations.
`);
W('anomaly-detection',R`
Most of the data is normal. Learn what normal looks like, and then report whatever does not fit. You rarely have examples of the strange things, which is why this works without labels.
A machine: temperature normally 70 ± 5, vibration normally 10 ± 2. New reading: 80 and 16.
# One feature: z-score
How many standard deviations away from normal?
$$ z_j=\frac{x_j-\mu_j}{\sigma_j}
> Temperature: $\frac{80-70}5=2$. Vibration: $\frac{16-10}2=3$. Each one alone is only a little suspicious.
# Several features: multiply the densities
Give each feature a bell curve. Assuming they are independent, multiply the heights:
$$ p(x)=\prod_j\mathcal N(x_j\mid\mu_j,\sigma_j^2)
If p(x) falls below a limit $\varepsilon$, raise the alarm.
> At the centre: $0.0798\times0.1995=0.0159$. Our reading: $0.0108\times0.0022=0.000024$. About 665 times less likely than a typical one.
# If the features are linked: Mahalanobis
Normally temperature and vibration rise together. "Hot but quiet" would be odd, although each value alone is fine. So use the distance that knows the covariance matrix $\Sigma$:
$$ d^2=(x-\mu)^T\Sigma^{-1}(x-\mu)
Without any link, that is simply the sum of the squared z-scores.
> $2^2+3^2=13$.
# From distance to probability
For bell-shaped data, $d^2$ follows a chi-square distribution with as many degrees of freedom as features. For exactly 2 features there is an easy formula:
$$ P(d^2>t)=e^{-t/2}
> $e^{-6.5}=0.0015$. Only 0.15% of normal readings are this far out. Alarm!
> The limit for "the strangest 1%": $e^{-t/2}=0.01$, so $t=-2\ln0.01=9.21$.
# Isolation Forest: how easy is it to cut off?
No bell curves needed. Choose a random feature and a random cut, and repeat, until the point is alone. In a crowd this takes many cuts. A loner is separated after a few. Average the number of cuts E[h] over many random trees and compare it with the usual number c(n):
$$ s=2^{-E[h]/c(n)}
> For n = 256, c = 10.24. An average point: $2^{-1}=0.5$. A point isolated after 4 cuts: $2^{-0.39}=0.76$. Near 1 means anomaly.
# LOF: compare with the neighbours
A village has fewer people per km² than a city, but that does not make it abnormal. So the Local Outlier Factor compares a point's density with that of its neighbours:
$$ \text{LOF}\approx\frac{\text{average density around the neighbours}}{\text{density around the point}}
> Neighbours 5, itself 5: LOF = 1, normal. Neighbours 5, itself 1: LOF = 5, an outlier.
# Where to draw the line?
Every method gives a score, and you decide the limit. If you expect 1% anomalies, take the top 1%. If you have a few known cases, choose the limit with the best precision and recall on them.
`);
W('association-rules',R`
People who buy bread also buy butter. But is that a real link, or is butter just popular with everybody? Three simple fractions answer this.
10 shopping baskets: 6 contain bread, 5 contain butter, 4 contain both.
# Support: how common is it?
$$ \text{supp}(A)=\frac{\text{baskets containing }A}{\text{all baskets}}
> supp(bread) = 0.6. supp(butter) = 0.5. supp(both) = 0.4.
Something that occurs in only 2 of a million baskets may be luck, and it isn't worth acting on. So we demand a minimum support.
# Confidence: how often is the rule right?
The rule "bread ⇒ butter". Look only at baskets with bread. How many of them also have butter?
$$ \text{conf}(A\Rightarrow B)=\frac{\text{supp}(A\text{ and }B)}{\text{supp}(A)}=P(B\mid A)
> $\frac{0.4}{0.6}=0.667$. Two out of three bread buyers take butter.
The direction matters: "butter ⇒ bread" gives $\frac{0.4}{0.5}=0.8$.
# The trap with confidence
Suppose 90% of all customers buy milk. Then "nails ⇒ milk" has about 90% confidence, though nails have nothing to do with milk. We must compare with how popular B is anyway.
# Lift: better than chance?
$$ \text{lift}=\frac{\text{conf}(A\Rightarrow B)}{\text{supp}(B)}=\frac{P(A\text{ and }B)}{P(A)\,P(B)}
Top: how often they really occur together. Bottom: how often they would by pure chance, if they were independent. 1 = no link. Above 1 = they attract each other. Below 1 = they avoid each other (tea or coffee).
> $\frac{0.667}{0.5}=1.33$. Bread buyers take butter 33% more often than the average customer. A real link. Nails and milk: $\frac{0.9}{0.9}=1$.
# Too many combinations
With 100 products there are $2^{100}$ possible sets. Impossible to count. But there is a simple truth, the <b>Apriori principle</b>: a set can never be more common than any part of it. Every basket with {bread, butter, caviar} is also a basket with {caviar}. So if caviar is rare, <i>every</i> set containing caviar is rare too, and you never have to look at them.
# The algorithm
Count single items and drop the rare ones. Build pairs only from the survivors, count, drop. Build triples only from surviving pairs, and so on. At the end, split each frequent set into rules and keep those with enough confidence and lift.
> Minimum support 0.4. Bread 0.6, butter 0.5, caviar 0.1. Caviar goes. There is only one pair left to count instead of three.
# Two more measures
<b>Leverage</b> is the same comparison as lift, but as a difference: $P(A,B)-P(A)P(B)$.
> $0.4-0.3=0.1$: 10% more of all baskets contain both than chance would give.
<b>Conviction</b> asks how much more often the rule would fail if there were no link: $\frac{1-\text{supp}(B)}{1-\text{conf}}$.
> $\frac{0.5}{0.333}=1.5$: without a link, the rule would be wrong 1.5 times as often.
`);
W('recommender-systems',R`
What should you watch next? Either find people with a taste like yours and see what they enjoyed, or describe both you and the film with a few hidden numbers and check whether they fit together.
Ratings for films 1, 2, 3. Asha: 5, 3, ?. Ben: 4, 2, 4. Chen: 1, 5, 2.
# The table with holes
Rows are users, columns are films. $r_{ui}$ is the rating of user u for item i. In reality about 99% is empty, because nobody has seen everything. The task is to guess the holes.
# Method 1: who has a similar taste?
Take the films both people rated. See the ratings as arrows, and calculate the cosine of the angle between them:
$$ \text{sim}(u,v)=\frac{r_u\cdot r_v}{\|r_u\|\,\|r_v\|}
> Asha (5, 3) and Ben (4, 2): $\frac{20+6}{5.83\times4.47}=0.997$. Asha and Chen (1, 5): $\frac{5+15}{5.83\times5.10}=0.673$.
Ben is Asha's twin in taste. (Some people always give high marks, so in practice you first subtract each person's average.)
# Predict: a weighted average
Ask everybody who has seen the film, but listen more to those who are similar:
$$ \hat r_{ui}=\frac{\sum_v\text{sim}(u,v)\;r_{vi}}{\sum_v|\text{sim}(u,v)|}
> $\frac{0.997\times4+0.673\times2}{0.997+0.673}=\frac{5.334}{1.670}=3.19$. Higher than the plain average of 4 and 2 (which is 3), because Ben's opinion counts for more.
# Method 2: hidden features
Imagine each film has two hidden numbers: how much action, how much romance. And each user has two: how much they like action, how much romance. Fit = dot product.
$$ \hat r_{ui}=p_u\cdot q_i=p_{u1}q_{i1}+p_{u2}q_{i2}+\dots
> User p = (1, 2), film q = (1.5, 1): $1.5+2=3.5$.
Nobody writes down these numbers. The computer <b>learns</b> them, so that the known ratings come out right. The meaning ("action") appears by itself, if at all. This is <b>matrix factorisation</b>.
# How are they learned?
Take one known rating and calculate the error $e=r_{ui}-p_u\cdot q_i$. The loss is $e^2$, plus a penalty $\lambda$ so that the numbers stay small. The chain rule gives the slope with respect to $p_u$: $-2e\,q_i+2\lambda p_u$. Go against it, and let $\eta$ absorb the 2:
$$ p_u\leftarrow p_u+\eta\,(e\,q_i-\lambda p_u)\qquad q_i\leftarrow q_i+\eta\,(e\,p_u-\lambda q_i)
In words: if the prediction was too low, move the user a bit towards the film, and the film towards the user.
> The true rating is 5, so e = 1.5. With $\eta=0.1$ and $\lambda=0.1$:
> $p=(1+0.1(2.25-0.1),\ 2+0.1(1.5-0.2))=(1.215,\ 2.13)$
> $q=(1.5+0.1(1.5-0.15),\ 1+0.1(3-0.1))=(1.635,\ 1.29)$
> New prediction $1.99+2.75=4.73$. Much closer to 5.
Repeat for all known ratings, many times. Then multiply out the holes.
# How much does it save?
> 10,000 users × 1,000 films = 10 million cells. With 20 hidden numbers each: $(10000+1000)\times20=220{,}000$ numbers.
Because there are so few, the model must find general patterns instead of learning every cell by heart.
# The cold start
A new user has rated nothing, so there is nothing to compare. Start with popular items, ask for a few favourites, or use facts such as genre, age or language.
`);
