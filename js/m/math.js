W('vectors',R`
A vector is just a list of numbers. The maths below answers four simple questions about such lists: how do I add two of them, how do I stretch one, how long is one, and how far apart are two?
We use two small vectors throughout: $a=(3,4)$ and $b=(1,2)$.
# Writing a vector down
We give the list a name, say a, and number its entries. $a_1$ is the first entry, $a_2$ the second, and so on up to $a_n$, the last one.
$$ a=(a_1,a_2,\dots,a_n)
The number of entries, n, is called the <b>dimension</b>. With 2 entries you can draw the vector: start at the origin (0, 0), walk $a_1$ to the right and $a_2$ up, and draw an arrow to where you land.
> $a=(3,4)$ means: 3 right, 4 up. Here $a_1=3$, $a_2=4$, $n=2$. A customer described by (age, income, visits) is a vector with $n=3$. We cannot draw 50 dimensions, but the arithmetic is exactly the same.
# Adding two vectors
Match up the positions and add: first with first, second with second. Never mix positions, because position 1 might mean "age" and position 2 "income".
$$ a+b=(a_1+b_1,\ a_2+b_2,\ \dots,\ a_n+b_n)
In the picture this means: walk along arrow a, then from where you stand walk along arrow b. The sum is the arrow from the start straight to the finish.
> $a+b=(3+1,\ 4+2)=(4,6)$.
# Multiplying by a single number
A plain number c is called a <b>scalar</b>, because it scales the arrow. Multiply every entry by it:
$$ c\,a=(c\,a_1,\ c\,a_2,\ \dots,\ c\,a_n)
If c is bigger than 1 the arrow gets longer. If c is between 0 and 1 it gets shorter. If c is negative the arrow turns round and points the opposite way.
> $2a=(6,8)$ is twice as long. $0.5a=(1.5,2)$ is half as long. $-1a=(-3,-4)$ points backwards.
# How long is a vector? (the norm)
Look at the drawing of (3, 4). Going 3 right and 4 up makes two sides of a right-angled triangle, and the arrow is the slanted third side. Pythagoras says: slanted side squared = sum of the other two sides squared.
$$ (\text{length})^2=a_1^2+a_2^2
We want the length, not its square, so take the square root of both sides. The length is written with double bars:
$$ \|a\|=\sqrt{a_1^2+a_2^2}
In more dimensions nothing new happens, you just keep adding squares under the root: $\sqrt{a_1^2+a_2^2+\dots+a_n^2}$.
> $\|a\|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.
# Keeping only the direction (unit vector)
Sometimes we care where the arrow points but not how long it is. Fix: shrink it until its length is exactly 1. If it is 5 long, divide by 5. In general, divide by its own length:
$$ \hat a=\frac{a}{\|a\|}
> $\hat a=(3/5,\ 4/5)=(0.6,0.8)$. Check its length: $\sqrt{0.36+0.64}=\sqrt1=1$. Correct.
# How far apart are two points?
Subtract one from the other. The result is the arrow that takes you from b to a. Its length is the distance.
$$ d(a,b)=\|a-b\|=\sqrt{(a_1-b_1)^2+(a_2-b_2)^2+\dots}
This one formula is the heart of K-nearest neighbours and K-means: "similar" customers are simply those whose vectors are a small distance apart.
> $a-b=(3-1,\ 4-2)=(2,2)$, so $d=\sqrt{2^2+2^2}=\sqrt8\approx2.83$.
`);
W('dot-product',R`
The dot product takes two lists of numbers and returns one number that says how much they agree: big and positive when the arrows point the same way, zero when they are at right angles, negative when they oppose each other.
We use $a=(3,4)$ and $b=(4,3)$.
# How to calculate it
Multiply matching entries, then add up the results.
$$ a\cdot b=a_1b_1+a_2b_2+\dots+a_nb_n=\sum_{i=1}^{n}a_ib_i
The $\sum$ version says exactly the same thing: "for each position i, multiply $a_i$ by $b_i$, and keep a running total".
> $a\cdot b=3\times4+4\times3=12+12=24$.
# A vector dotted with itself gives its length squared
Put b = a in the formula: $a\cdot a=a_1^2+a_2^2+\dots$ That is exactly what stands under the square root in the length formula. So:
$$ a\cdot a=\|a\|^2
Remember this; we need it in the next steps.
> $a\cdot a=9+16=25=5^2$, and the length of a is indeed 5.
# Where does the angle come from? Start from a triangle
Draw a and b from the same point, and join their tips. The third side is the arrow $a-b$. School trigonometry has a rule for any triangle, the <b>law of cosines</b> (Pythagoras plus a correction for the angle not being 90°):
$$ \|a-b\|^2=\|a\|^2+\|b\|^2-2\|a\|\|b\|\cos\theta
Here $\theta$ ("theta") is the angle between a and b.
# Calculate the same side a second way
Using step 2, the squared length of $a-b$ is $(a-b)\cdot(a-b)$. Multiply out the brackets just like $(p-q)^2=p^2-2pq+q^2$:
$$ \|a-b\|^2=a\cdot a-2\,a\cdot b+b\cdot b=\|a\|^2+\|b\|^2-2\,a\cdot b
# Compare the two results
Both expressions are the same length squared, so they are equal. The pieces $\|a\|^2+\|b\|^2$ appear in both and cancel. What is left is $-2\,a\cdot b=-2\|a\|\|b\|\cos\theta$. Divide both sides by −2:
$$ a\cdot b=\|a\|\,\|b\|\cos\theta
So "multiply and add" secretly measures <b>length × length × how aligned they are</b>. That is why the dot product is everywhere in machine learning.
# Reading the sign
Lengths are never negative, so the sign comes only from $\cos\theta$. Cosine is 1 at 0°, 0 at 90° and −1 at 180°.
Positive: less than 90° apart, they roughly agree. Zero: exactly 90°, unrelated directions. Negative: more than 90°, they disagree.
> $(1,0)\cdot(0,1)=0$: right and up are perpendicular. $(1,0)\cdot(-1,0)=-1$: right and left are opposites.
# Cosine similarity: agreement without length
A long document has bigger word counts than a short one even on the same topic. To compare only direction, divide the lengths away:
$$ \cos\theta=\frac{a\cdot b}{\|a\|\,\|b\|}
The answer is always between −1 and 1, where 1 means "same direction".
> Both lengths are 5, so $\cos\theta=24/(5\times5)=0.96$. That is an angle of about 16°, so these two are very similar.
# Projection: the shadow of b on a
Shine a light straight down onto the line of a. How long is the shadow of b? From the right triangle it is $\|b\|\cos\theta$. Replace $\cos\theta$ with the formula above and $\|b\|$ cancels:
$$ \text{shadow length}=\frac{a\cdot b}{\|a\|}
To get the shadow as an arrow, multiply this length by the unit vector $a/\|a\|$, which gives $\frac{a\cdot b}{\|a\|^2}\,a$. PCA uses exactly this to squash data onto its best line.
> Shadow length $=24/5=4.8$. Shadow arrow $=\frac{24}{25}(3,4)=(2.88,3.84)$.
`);
W('matrix-transform',R`
A matrix is a table of numbers, but the useful way to see it is as a machine: a vector goes in, a different vector comes out. The table records just one thing: where the basic directions "one step right" and "one step up" end up.
We use $A=\begin{bmatrix}2&1\\0&3\end{bmatrix}$ and $x=(1,2)$.
# Reading the table
Rows go across, columns go down. $a_{ij}$ means "row i, column j", always row first. An $m\times n$ matrix has m rows and n columns.
> In our A, $a_{12}$ is row 1, column 2, which is 1. And $a_{21}=0$, $a_{22}=3$.
# Putting a vector through: the row way
Each row produces one output number. Take the row, take the vector, and do a dot product (multiply matching entries, add).
$$ \begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}ax+by\\cx+dy\end{bmatrix}
Think of a row as a recipe and the vector as the ingredients.
> Row 1: $2\times1+1\times2=4$. Row 2: $0\times1+3\times2=6$. So $Ax=(4,6)$.
# The same thing, the column way
Regroup the answer: everything multiplied by x together, everything multiplied by y together.
$$ Ax=x\begin{bmatrix}a\\c\end{bmatrix}+y\begin{bmatrix}b\\d\end{bmatrix}
So the output is a mix of A's columns, and the vector says how much of each to take. Put in $(1,0)$, one step right, and only column 1 survives. Put in $(0,1)$ and only column 2 survives. So <b>the columns are the places where the two basic arrows land</b>. If you know those, you know the entire machine.
> $1\times(2,0)+2\times(1,3)=(2,0)+(2,6)=(4,6)$. Same answer as before.
# Determinant: how much does area grow?
Draw the 1-by-1 square on the two basic arrows. After the transformation it becomes a slanted shape (a parallelogram) on the two columns. Its area works out to be:
$$ \det A=ad-bc
Because the grid stays evenly spaced, <i>every</i> area is multiplied by this same number. A negative value means space was also flipped over, like a mirror. Zero means everything was squashed onto a line.
> $\det A=2\times3-1\times0=6$. A circle with area 10 would become an ellipse with area 60.
# Inverse: running the machine backwards
The inverse $A^{-1}$ is the machine that undoes A. For 2×2 there is a recipe: swap a and d, put minus signs on b and c, divide everything by the determinant.
$$ A^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}
Why can it fail? If the determinant is 0 we would divide by zero. In pictures: once everything is squashed onto a line, many different points sit on top of each other, and no machine can tell which one you started from.
> $A^{-1}=\frac16\begin{bmatrix}3&-1\\0&2\end{bmatrix}$. Send (4, 6) through: row 1 gives $(12-6)/6=1$, row 2 gives $12/6=2$. We are back at (1, 2).
# The "do nothing" matrix
The <b>identity</b> $I=\begin{bmatrix}1&0\\0&1\end{bmatrix}$ leaves (1, 0) and (0, 1) where they are, so nothing moves: $Ix=x$. It plays the role of the number 1. Just as $5\times\frac15=1$, a machine followed by its inverse is "do nothing": $A^{-1}A=I$.
`);
W('matrix-multiplication',R`
If a matrix is a machine, multiplying two matrices joins two machines into one. $AB$ means "first do B, then do A". All the strange rules follow from that sentence.
We use $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ and $B=\begin{bmatrix}5&6\\7&8\end{bmatrix}$.
# Check that the shapes fit
Write the two sizes side by side. The two inner numbers must be equal, and the two outer numbers give the size of the answer.
$$ (m\times \mathbf n)\cdot(\mathbf n\times p)\ \to\ (m\times p)
Why? B outputs vectors with n entries, and A must accept vectors with n entries. Like a plug and a socket.
> A 2×3 times a 3×4 works and gives 2×4. A 2×3 times a 2×3 does not work, because 3 ≠ 2.
# Calculate one entry
To get the entry in row i, column j of the answer: take row i of the left matrix, column j of the right matrix, and do a dot product.
$$ c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}=\sum_{k=1}^{n}a_{ik}b_{kj}
The letter k just walks along the row of A and down the column of B at the same time.
> $c_{11}$ = row 1 of A · column 1 of B $=1\times5+2\times7=19$.
# Repeat for every entry
Go through all row–column pairs in turn.
> $c_{12}=1\times6+2\times8=22$
> $c_{21}=3\times5+4\times7=43$
> $c_{22}=3\times6+4\times8=50$
> So $AB=\begin{bmatrix}19&22\\43&50\end{bmatrix}$.
# Order matters
With ordinary numbers $3\times5=5\times3$. With matrices usually $AB\ne BA$. It makes sense: putting on socks and then shoes is not the same as shoes and then socks.
> $BA$ has top-left entry $5\times1+6\times3=23$, not 19. A different matrix.
# But grouping does not matter
For three machines in a row, joining the first two or the last two beforehand gives the same overall machine:
$$ (AB)C=A(BC)
So you may choose the grouping that costs less work, as long as you keep the order left to right.
# Transpose of a product
Transposing, written $A^T$, turns rows into columns. For a product, the order flips:
$$ (AB)^T=B^TA^T
You can see why from shapes. If A is 2×3 and B is 3×4, then $A^T$ is 3×2 and $B^T$ is 4×3. Only $B^TA^T$ fits: (4×3)(3×2).
# How much work is it?
The answer has $m\times p$ entries and each one needs n multiplications, so the total is $m\times n\times p$.
> Two 1000 × 1000 matrices need $1000^3$ = one billion multiplications. That is why deep learning runs on GPUs, which do thousands of them at once.
`);
W('eigenvectors',R`
Most arrows change direction when a matrix acts on them. A few special ones do not: they only get longer or shorter. Those are eigenvectors, and the stretch factor is the eigenvalue. They show the matrix's natural axes.
We use $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$.
# Write the idea as an equation
"The machine A only stretches v" becomes:
$$ Av=\lambda v
Left side: put v through the matrix. Right side: just multiply v by an ordinary number $\lambda$ ("lambda"). We exclude v = 0, since the zero arrow would work for everything and tells us nothing.
> Try $v=(1,1)$: $Av=(2+1,\ 1+2)=(3,3)=3\times(1,1)$. It worked! So (1, 1) is an eigenvector with $\lambda=3$. Try (1, 0): $Av=(2,1)$, which points elsewhere. Not an eigenvector.
# Bring everything to one side
Guessing is not a method, so let us solve it. Subtract $\lambda v$ from both sides: $Av-\lambda v=0$. We want to take v out as a common factor, but "matrix minus number" makes no sense. The trick is to write $\lambda v$ as $\lambda Iv$, where I is the do-nothing matrix. Now both are matrices:
$$ (A-\lambda I)v=0
$A-\lambda I$ simply means: subtract $\lambda$ from each number on the diagonal.
> $A-\lambda I=\begin{bmatrix}2-\lambda&1\\1&2-\lambda\end{bmatrix}$.
# Why the determinant must be zero
We need a <b>non-zero</b> arrow that this matrix sends to zero. If the matrix had an inverse, we could undo it and find v = 0, the boring answer. So it must have no inverse, and a matrix has no inverse exactly when its determinant is 0:
$$ \det(A-\lambda I)=0
This is called the <b>characteristic equation</b>. Notice that v is gone and only $\lambda$ is left to find.
# Solve for λ
For a 2×2 matrix the determinant is $(a-\lambda)(d-\lambda)-bc$. Multiply out and you get a normal quadratic equation:
$$ \lambda^2-(a+d)\lambda+(ad-bc)=0
> $(2-\lambda)^2-1=0$, so $(2-\lambda)^2=1$, so $2-\lambda=\pm1$. The two eigenvalues are $\lambda=1$ and $\lambda=3$.
# Find the arrow for each λ
Put one $\lambda$ back into $(A-\lambda I)v=0$ and solve for $v=(x,y)$.
> $\lambda=3$: row 1 says $-x+y=0$, so $y=x$. Any arrow like (1, 1) works.
> $\lambda=1$: row 1 says $x+y=0$, so $y=-x$. Any arrow like (1, −1) works.
You always get a whole line of answers, because if v works then 2v works too. We usually pick the one with length 1.
# Check your answer
Two quick checks catch most exam mistakes. The eigenvalues must add up to the sum of the diagonal (called the <b>trace</b>) and multiply to the determinant.
> Sum: $1+3=4=2+2$. Product: $1\times3=3=2\times2-1\times1$. Both match.
# Why data science loves this
Our A is <b>symmetric</b> (a mirror image across the diagonal). For such matrices the eigenvectors are always at right angles.
> $(1,1)\cdot(1,-1)=1-1=0$. Perpendicular, as promised.
A covariance matrix is symmetric. Its eigenvectors are the directions in which the data spreads, and its eigenvalues say how much. That is PCA in one sentence.
`);
W('svd',R`
SVD says every matrix, however messy, is only three simple actions in a row: rotate, stretch along the axes, rotate again. Sorting the stretches from biggest to smallest shows which parts of the data matter and which can be thrown away.
We use $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$.
# The statement
$$ A=U\,\Sigma\,V^T
Read it right to left, the order in which it acts. $V^T$ rotates the input. $\Sigma$ stretches each axis; it has numbers only on its diagonal, and they are the <b>singular values</b> $\sigma_1\ge\sigma_2\ge\dots\ge0$. U rotates the result into place.
"Orthogonal" matrices like U and V are pure rotations or mirrors. Their transpose undoes them, so $U^TU=I$. We use that next.
# Find V and Σ: get rid of U
Two unknown rotations are hard to find at once. The trick is to multiply A by its own transpose, which makes U disappear:
$$ A^TA=(U\Sigma V^T)^T(U\Sigma V^T)=V\Sigma\,\underbrace{U^TU}_{I}\,\Sigma V^T=V\Sigma^2V^T
This has exactly the shape of an eigenvector problem. So the columns of V are the eigenvectors of $A^TA$, and its eigenvalues are the singular values squared.
$$ \sigma_i=\sqrt{\lambda_i}
> $A^TA=\begin{bmatrix}3&4\\0&5\end{bmatrix}\begin{bmatrix}3&0\\4&5\end{bmatrix}=\begin{bmatrix}25&20\\20&25\end{bmatrix}$. Its eigenvalues are 45 and 5 (check: sum 50, product 625 − 400 = 225). So $\sigma_1=\sqrt{45}\approx6.71$ and $\sigma_2=\sqrt5\approx2.24$.
> The eigenvectors are $v_1=(1,1)/\sqrt2$ and $v_2=(1,-1)/\sqrt2$.
# Find U from what we have
Send $v_i$ through A. The result is the arrow $u_i$, stretched by $\sigma_i$. Divide the stretch away:
$$ u_i=\frac{A v_i}{\sigma_i}
> $Av_1=(3,9)/\sqrt2$. Divide by $\sqrt{45}$: $u_1=(3,9)/\sqrt{90}=(0.316,0.949)$. Its length is 1, as it should be.
# See A as a pile of layers
Multiplying the three matrices out can be regrouped as a sum of simple layers:
$$ A=\sigma_1u_1v_1^T+\sigma_2u_2v_2^T+\dots
Each layer is one column times one row, the simplest matrix possible ("rank 1"). The first has the largest $\sigma$, so it carries the most information. For a photo, layer 1 is a blurry sketch and later layers add detail.
> Layer 1 is $\sqrt{45}\,u_1v_1^T=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix}$. Layer 2 is $\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix}$. Add them and you get A back.
# Compress by dropping small layers
Keep only the first k layers and call the result $A_k$. The Eckart–Young theorem guarantees that no other matrix of that simplicity gets closer to A. That is why SVD is used for compression and recommenders.
# How much did we keep?
Measure "information" by the squared singular values. The share kept by the first k layers is:
$$ \frac{\sigma_1^2+\dots+\sigma_k^2}{\sigma_1^2+\sigma_2^2+\dots}
> Keeping one layer: $45/(45+5)=0.90$. One layer out of two holds 90% of it.
`);
W('derivatives',R`
A derivative answers one question: if I nudge the input a tiny bit, how fast does the output move? It is the slope of the curve at one exact point. Training a model is nothing but asking this question about the error, again and again.
We use $f(x)=x^2$ and stand at $x=3$.
# Slope between two points
On a straight line, slope = how much you went up ÷ how much you went across. On a curve, take two points: one at x and one a small step h further, at $x+h$. The height there is $f(x+h)$.
$$ \text{slope}=\frac{\text{up}}{\text{across}}=\frac{f(x+h)-f(x)}{h}
> From x = 3 with h = 1: $(4^2-3^2)/1=16-9=7$.
# Make the step smaller and smaller
The slope over a big step is only an average. We want the slope exactly <i>at</i> x, so we shrink h and watch what number the answer settles on.
> h = 0.1: $(3.1^2-9)/0.1=0.61/0.1=6.1$
> h = 0.01: $(3.01^2-9)/0.01=0.0601/0.01=6.01$
> It is clearly heading for 6.
"The value it is heading for" is called the <b>limit</b>, and that is the definition of the derivative:
$$ f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}
We cannot simply put h = 0, because 0/0 means nothing. That is why we talk about approaching.
# Do it with algebra, once and for all
Instead of trying numbers for each x, keep x as a letter. Expand $(x+h)^2=x^2+2xh+h^2$:
$$ \frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}=2x+h
The $x^2$ cancelled, and dividing by h was allowed because h is not yet 0. Now let h shrink to 0 and only $2x$ is left. So the derivative of $x^2$ is $2x$, at every x.
> At x = 3: $2\times3=6$. Exactly what the numbers were heading for.
# The shortcut rules
Nobody does limits every time. These rules were each proved once with the method above:
<b>Constant:</b> derivative 0, since it never changes. <b>Power:</b> bring the power down in front, then reduce it by one.
$$ \frac{d}{dx}x^n=n\,x^{n-1}
<b>Sum:</b> do each part separately. <b>Constant times something:</b> the constant just stays in front. Also $(e^x)'=e^x$ and $(\ln x)'=\frac1x$.
> $f(x)=5x^3+2x+7$ gives $f'(x)=5\cdot3x^2+2+0=15x^2+2$.
# Products and fractions
When two things that both change are multiplied, each gets its turn to change while the other stays:
$$ (fg)'=f'g+fg'\qquad\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}
> $(x^2e^x)'=2x\,e^x+x^2e^x$.
# Flat spots are where the action is
At the bottom of a valley or the top of a hill, the curve is momentarily flat, so the slope is 0. To find a lowest or highest point, set the derivative to 0 and solve. This is how almost every formula in this atlas is derived.
> $f(x)=x^2-6x+10$: $f'(x)=2x-6=0$ gives $x=3$, where $f(3)=9-18+10=1$.
# Valley or hill?
The second derivative $f''$ is the slope of the slope. If it is positive, the slope is growing (downhill, flat, uphill), so it is a valley: a minimum. If it is negative, it is a hill: a maximum.
> $f''(x)=2>0$, so x = 3 is a minimum.
`);
W('gradient',R`
A derivative is the slope when there is one input. A model's error depends on thousands of inputs (its weights). The gradient is simply all those slopes collected in one list, and that list happens to point straight uphill.
We use $f(x,y)=x^2+3y^2$ at the point $(2,1)$.
# One slope at a time: partial derivatives
Stand on a hillside. You can ask how steep it is going east, and separately how steep it is going north. For "east", freeze y (treat it like the number 7) and differentiate with respect to x only. The curly $\partial$ is a reminder that other variables are being held still.
$$ \frac{\partial f}{\partial x}=2x\qquad \frac{\partial f}{\partial y}=6y
In the first, $3y^2$ vanished because a frozen y makes it a constant, and constants have slope 0.
> At (2, 1): slope east $=4$, slope north $=6$.
# Put them in a list
$$ \nabla f=\left(\frac{\partial f}{\partial x_1},\ \frac{\partial f}{\partial x_2},\ \dots,\ \frac{\partial f}{\partial x_n}\right)
The triangle $\nabla$ is read "nabla" or "grad". One entry per variable. A network with a million weights has a gradient with a million entries, but each is an ordinary slope.
> $\nabla f(2,1)=(4,6)$.
# Slope in any other direction
What about north-east? Moving in a direction means going partly east and partly north, so the slope is a mix of both, weighted by how much you move each way. That mix is a dot product with a direction arrow u of length 1:
$$ D_uf=\nabla f\cdot u=\frac{\partial f}{\partial x}u_1+\frac{\partial f}{\partial y}u_2
> North-east is $u=(0.707,0.707)$, so the slope is $4(0.707)+6(0.707)=7.07$.
# Which direction is steepest?
From the dot-product topic, $\nabla f\cdot u=\|\nabla f\|\,\|u\|\cos\theta$, and u has length 1. So the slope is $\|\nabla f\|\cos\theta$. Cosine can be at most 1, and that happens when the angle is 0, when u points exactly along the gradient.
So <b>the gradient is the direction of steepest climb, and its length is how steep that climb is</b>. The opposite direction, $-\nabla f$, has cosine −1: the steepest way down. That single fact is the basis of gradient descent.
> Steepest slope at (2, 1): $\sqrt{4^2+6^2}=\sqrt{52}\approx7.21$. Slightly more than the 7.07 of north-east, as it must be.
# Gradient and contour lines
On a map, a contour line joins points of equal height. Walk along it and your height does not change, so the slope that way is 0. A dot product of 0 means a right angle. So the gradient always crosses contour lines at 90°.
# Where the gradient is zero
At the bottom of a bowl it is flat in every direction, so every entry is 0. To find a minimum, set all partial derivatives to 0 at once.
> $2x=0$ and $6y=0$ give (0, 0), the bottom of our bowl.
A zero gradient can also be a hilltop, or a saddle (up one way, down the other, like a mountain pass). The table of second derivatives, the <b>Hessian</b>, tells you which.
`);
W('chain-rule',R`
When one thing affects a second, and the second affects a third, the effects multiply. If the bicycle wheel turns 3 times per pedal turn, and you move 2 metres per wheel turn, you move 3 × 2 = 6 metres per pedal turn. That is the whole chain rule.
We use $y=(2x+1)^3$ at $x=1$.
# Split the formula into links
Find the inside part and give it a name, u. Then the outside is simple.
$$ u=2x+1\qquad y=u^3
x affects u, and u affects y.
> At x = 1: $u=3$ and $y=27$.
# How a nudge travels along the chain
Nudge x by a tiny $\Delta x$. By the meaning of a derivative, u moves by about (slope of u) × (nudge): $\Delta u\approx\frac{du}{dx}\Delta x$. That movement of u is itself a nudge for y: $\Delta y\approx\frac{dy}{du}\Delta u$. Put the first into the second:
$$ \Delta y\approx\frac{dy}{du}\cdot\frac{du}{dx}\cdot\Delta x
> Nudge x by 0.01. The slope of u is 2, so u moves 0.02. The slope of $u^3$ at u = 3 is $3u^2=27$, so y moves $27\times0.02=0.54$.
# Divide by the nudge
$$ \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}
In words: <b>slope of the outside × slope of the inside</b>. It looks as if the two du cancel like fractions, which is a good way to remember it.
> $\frac{dy}{dx}=3u^2\times2=6(2x+1)^2$. At x = 1: $6\times9=54$. Check: $0.54/0.01=54$.
# Longer chains
More links just mean more factors. Think of a row of gears.
$$ \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dv}\cdot\frac{dv}{dx}
A deep network is a very long chain, one link per layer. If every factor is small, say 0.2, the product becomes almost nothing. That is the vanishing gradient problem.
# When there is more than one route
Suppose t affects x and y, and both affect z. The nudge reaches z by two routes. Multiply along each route, then <b>add</b> the routes:
$$ \frac{dz}{dt}=\frac{\partial z}{\partial x}\frac{dx}{dt}+\frac{\partial z}{\partial y}\frac{dy}{dt}
> $z=xy$ with $x=t^2$, $y=3t$. Route 1: $y\cdot2t=6t^2$. Route 2: $x\cdot3=3t^2$. Total $9t^2$. Check directly: $z=3t^3$, with derivative $9t^2$. Same.
# Where you meet this: a single neuron
A neuron's error is a chain: weight → score → output → loss. To know how the weight affects the loss, multiply three slopes.
> Prediction $p=wx$ with $w=2,\ x=3$, target 5, loss $L=(p-5)^2$. Then $p=6$. Slope of L with respect to p: $2(6-5)=2$. Slope of p with respect to w: $x=3$. So $\frac{dL}{dw}=2\times3=6$. Positive, so making w bigger makes the error worse, and we should reduce w.
<b>Backpropagation</b> is this, done from the loss backwards, storing shared pieces so that nothing is calculated twice.
`);
W('integrals',R`
An integral is a total: the area under a curve. If the curve shows your speed, the area is the distance you drove. If the curve is a probability density, the area is a probability.
We find the area under $f(x)=x^2$ from 0 to 3.
# Cut the area into strips
We know the area of a rectangle (width × height) but not of a curved shape. So cut the range from a to b into n thin strips. Each has width $\Delta x=\frac{b-a}n$, and we pretend each strip is a rectangle whose height is the curve at that place.
$$ \text{area}\approx f(x_1)\Delta x+f(x_2)\Delta x+\dots+f(x_n)\Delta x=\sum_{i=1}^nf(x_i)\,\Delta x
> 3 strips of width 1, using the right-hand edges 1, 2, 3: $1+4+9=14$. Too big, because the rectangles stick out above the curve.
# Use more strips
Thinner strips hug the curve better, so the mistake shrinks.
> 6 strips of width 0.5: $0.5\,(0.25+1+2.25+4+6.25+9)=11.375$. With 300 strips you get 9.045. The numbers are heading for 9.
The number it settles on is the integral. The symbol $\int$ is a stretched S for "sum", and dx is the strip width once it has become tiny:
$$ \int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^nf(x_i)\,\Delta x
# The great shortcut
Adding 300 strips is boring. Let $F(x)$ be the area collected so far, from the start up to x. Move x a little to the right. The new area is one thin strip: height $f(x)$ times the width. So the <i>rate</i> at which area grows is $f(x)$:
$$ F'(x)=f(x)
So integration is differentiation backwards! We only need a function F whose derivative is f. It is called an <b>antiderivative</b>. The area between a and b is what you have collected at b, minus what you already had at a:
$$ \int_a^bf(x)\,dx=F(b)-F(a)
This is the <b>fundamental theorem of calculus</b>.
# Finding F: reverse the power rule
Differentiating brings the power down and reduces it by 1. To reverse: increase the power by 1, then divide by the new power.
$$ \int x^n\,dx=\frac{x^{n+1}}{n+1}+C
The $+C$ is there because constants vanish when differentiated, so we cannot know which one was there. In $F(b)-F(a)$ it cancels.
> For $x^2$: $F(x)=\frac{x^3}3$. Check: its derivative is $\frac{3x^2}3=x^2$. Area $=\frac{27}3-\frac03=9$. Exactly what the strips were heading for.
# Two more to remember
$\int e^x\,dx=e^x+C$, because $e^x$ is its own derivative. $\int\frac1x\,dx=\ln|x|+C$. This one fills the gap at $n=-1$, where the power rule would divide by zero.
# Why statistics needs it
For something continuous, like height, the density curve $f(x)$ has total area 1 (100%). The chance of landing between a and b is the area between them, and the average is a "weighted sum" done with an integral:
$$ P(a\le X\le b)=\int_a^bf(x)\,dx\qquad E[X]=\int x\,f(x)\,dx
> A bus arrives at any moment in 0–10 minutes, so $f(x)=\frac1{10}$. P(between 2 and 5) is a rectangle: $3\times\frac1{10}=0.3$. Average wait: $\int_0^{10}\frac x{10}dx=\frac{100}{20}=5$ minutes.
`);
W('gradient-descent',R`
You are on a foggy hillside and want to reach the bottom. You cannot see far, but you can feel the slope under your feet. So you take a small step downhill, feel again, and repeat. The hill is the model's error, and your position is the model's weights.
We use the simple loss $L(w)=(w-4)^2$, whose lowest point is clearly at $w=4$. We start at $w=0$.
# Feel the slope
Differentiate the loss. (Chain rule: the outside $u^2$ gives $2u$, the inside $w-4$ gives 1.)
$$ \frac{dL}{dw}=2(w-4)
> At w = 0 the slope is $2(0-4)=-8$. Negative means the loss goes <i>down</i> as w goes up, so we should increase w.
# Why we subtract the slope
The slope tells you which way is up: positive means "up is to the right", negative means "up is to the left". We want down, so we go against it. That is the minus sign in the rule:
$$ w_{\text{new}}=w_{\text{old}}-\eta\cdot\frac{dL}{dw}
$\eta$ ("eta") is the <b>learning rate</b>, a small number you choose which sets the size of the steps.
> With $\eta=0.1$: $w=0-0.1\times(-8)=0.8$. We moved right, towards 4.
# Repeat
> Step 2: slope at 0.8 is $2(0.8-4)=-6.4$, so $w=0.8+0.64=1.44$
> Step 3: slope is $-5.12$, so $w=1.44+0.512=1.952$
> The loss went 16 → 10.24 → 6.55 → 4.19.
Notice that the steps get smaller by themselves as we near the bottom, because the slope gets gentler. We did not change $\eta$.
# Proof that the loss really falls
For a tiny move $\Delta$, the change in loss is about slope × move. That is what a slope means.
$$ L(w+\Delta)\approx L(w)+L'(w)\cdot\Delta
Our move is $\Delta=-\eta L'(w)$. Put it in:
$$ \text{change in loss}\approx L'(w)\cdot\big(-\eta L'(w)\big)=-\eta\,\big(L'(w)\big)^2
A square is never negative, and there is a minus in front, so the change is negative: the loss falls. The only small print is "for a tiny move", so $\eta$ must not be too big.
# What if the learning rate is too big?
For our loss, look at the gap to the target, $w-4$. After one step the new gap is $(w-4)-\eta\cdot2(w-4)=(1-2\eta)(w-4)$. So every step multiplies the gap by $(1-2\eta)$.
> $\eta=0.1$: factor 0.8, the gap shrinks steadily.
> $\eta=0.5$: factor 0, we land exactly on 4 in one step.
> $\eta=0.9$: factor −0.8, we jump over the valley from side to side but still get closer.
> $\eta=1.1$: factor −1.2, every jump lands further away. The loss explodes.
In general, with curvature $c=L''$ (here 2), the gap is multiplied by $(1-\eta c)$ and it works only when $0<\eta<2/c$.
# Many weights at once
With many weights, do the same thing to each one using its own partial slope. In vector form, the slope becomes the gradient:
$$ w_{t+1}=w_t-\eta\,\nabla L(w_t)
The small t is only a step counter: "next weights = current weights − step size × gradient".
# How much data per step?
The true slope needs every training example. That is <b>batch</b> gradient descent: accurate, slow. Using a single random example is <b>stochastic</b> (SGD): fast, jittery. Using 32 to 1024 at a time is <b>mini-batch</b>, the normal choice. Stop when the validation error no longer improves.
`);
W('convexity',R`
A convex function is shaped like a bowl. That matters because in a bowl there is only one bottom: wherever you start, going downhill leads to the best answer. In a landscape with many valleys you may get stuck in a poor one.
We use $f(x)=x^2$ and the points $a=1$ and $b=5$.
# The picture
Pick any two points on the curve and join them with a straight string. If the string is always above (or touching) the curve, whichever two points you pick, the function is convex.
# A formula for "a point between a and b"
Let $\lambda$ be a mixing number between 0 and 1. The mix $\lambda a+(1-\lambda)b$ slides from b (when $\lambda=0$) to a (when $\lambda=1$).
> $\lambda=0.5$: $0.5\times1+0.5\times5=3$, the middle. $\lambda=0.75$: $0.75+1.25=2$, nearer to a.
# Turn the picture into an inequality
At that in-between place, the height of the <b>curve</b> is $f(\lambda a+(1-\lambda)b)$. The height of the <b>string</b> is the same mix of the two end heights: $\lambda f(a)+(1-\lambda)f(b)$. "Curve below string" becomes:
$$ f(\lambda a+(1-\lambda)b)\ \le\ \lambda f(a)+(1-\lambda)f(b)
It looks frightening, but it only says "curve ≤ string".
> At the middle, x = 3: the curve is $3^2=9$, the string is $0.5(1)+0.5(25)=13$. $9\le13$, fine.
# A much quicker test
Checking every pair is impossible. But a bowl always bends upwards, meaning the slope keeps increasing from left to right. "The slope is increasing" means the second derivative is not negative:
$$ f''(x)\ge0\ \text{ for every }x
> $x^2$: $f''=2$, always positive, so convex. $x^3$: $f''=6x$, negative for x < 0, so not convex.
# With many variables
Now there is a whole table of second derivatives, the <b>Hessian</b> H. The bowl must bend upwards in every direction. The bending along the natural axes of H is given by its eigenvalues, so the test is: all eigenvalues ≥ 0. The official name for this is "positive semidefinite".
> $f=x^2+3y^2$: $H=\begin{bmatrix}2&0\\0&6\end{bmatrix}$ with eigenvalues 2 and 6. A bowl. But $x^2-y^2$ has eigenvalues 2 and −2: up one way, down the other. A saddle.
# Building convex functions from pieces
Adding bowls gives a bowl. Putting a straight-line expression inside a bowl keeps it a bowl. So each squared error $(y-wx)^2$ is convex in w, and their sum is too. That is why linear regression has one clear best answer.
# Why every local minimum is the best one
Suppose you sit at a low spot a, but somewhere else there is an even lower point b. The string from a to b goes downhill the entire way. The curve lies below the string, so right next to a the curve is already lower than a. But then a was not a low spot. Contradiction! So no lower point can exist.
Linear and logistic regression are convex. Neural networks are not, which is why the starting weights and the optimiser matter for them.
`);
W('taylor-series',R`
Complicated curves are hard to work with. Polynomials like $1+x+x^2$ are easy. A Taylor series builds a polynomial that copies a curve near one point, by matching its height, then its slope, then its bend, and so on.
We copy $f(x)=e^x$ near $a=0$, and use it to estimate $e^{0.5}$ (true value 1.6487).
# Copy the height
The laziest copy is a flat line at the right height: $f(x)\approx f(a)$.
> $e^0=1$, so our first guess is $e^{0.5}\approx1$. Poor.
# Also copy the slope
Tilt the line so that it leaves the point at the same angle as the curve. We start at $f(a)$ and climb with slope $f'(a)$ for a distance of $(x-a)$:
$$ f(x)\approx f(a)+f'(a)(x-a)
This is the tangent line. Gradient descent uses exactly this approximation.
> The derivative of $e^x$ is $e^x$, so the slope at 0 is 1. Guess: $1+1\times0.5=1.5$. Better.
# Also copy the bend: where does the ½ come from?
Add a term $c(x-a)^2$ and choose c so that the second derivatives agree. Differentiate $c(x-a)^2$ twice: first $2c(x-a)$, then $2c$. We need $2c=f''(a)$, so $c=\frac{f''(a)}2$.
$$ f(x)\approx f(a)+f'(a)(x-a)+\frac{f''(a)}{2}(x-a)^2
> $f''(0)=1$: guess $1.5+\frac{0.5^2}2=1.625$.
# See the pattern: factorials
Differentiate $(x-a)^3$ three times: the powers come down as 3, then 2, then 1, giving $3\times2\times1=6=3!$. To cancel that, divide by $3!$. In general, the n-th term is divided by $n!$:
$$ f(x)=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\frac{f'''(a)}{3!}(x-a)^3+\dots
> Third term: $\frac{0.5^3}6=0.0208$, total 1.6458. Only 0.003 away from the truth, using nothing but + − × ÷.
# Famous ones to know
$$ e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots
$$ \sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots\qquad \ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots
The first tells you that $e^x\approx1+x$ when x is small, a trick used everywhere. The ln series works only for x between −1 and 1.
# What it has to do with training models
Copy the loss near the current weights. Using only the slope gives <b>gradient descent</b>. Using the bend as well gives a small bowl, $f(w)+f'(w)\Delta+\frac12f''(w)\Delta^2$, and we can jump straight to its bottom. Differentiate with respect to the step $\Delta$ and set to 0: $f'(w)+f''(w)\Delta=0$, so
$$ \Delta=-\frac{f'(w)}{f''(w)}
That is <b>Newton's method</b>. With many weights the bend is the Hessian matrix H, and dividing becomes multiplying by its inverse: $\Delta=-H^{-1}\nabla f$.
> Loss $(w-4)^2$ at $w=0$: $\Delta=-(-8)/2=4$. It lands on the answer in a single jump, because this loss really is a bowl.
`);
W('norms',R`
"How big is this vector?" has more than one sensible answer. A taxi must follow the streets, a bird flies straight. A norm is a rule for measuring size, and different rules make models behave differently.
We use $v=(3,-4)$.
# L1: the taxi distance
Walk along the streets: 3 blocks one way, 4 blocks the other. Direction does not matter, so drop minus signs (that is what $|\cdot|$ does) and add.
$$ \|v\|_1=|v_1|+|v_2|+\dots+|v_n|
> $|3|+|-4|=7$.
# L2: the straight line
Fly like a bird. This is Pythagoras: square, add, take the root.
$$ \|v\|_2=\sqrt{v_1^2+v_2^2+\dots+v_n^2}
When people say just "length" or "norm", they mean this one.
> $\sqrt{9+16}=5$.
# L∞: only the biggest counts
Ignore everything except the largest entry.
$$ \|v\|_\infty=\max_i|v_i|
> $\max(3,4)=4$. Useful when you ask "what is the worst single error?"
# One formula for all of them
All three are the same recipe with a different power p: raise to the power p, add, take the p-th root.
$$ \|v\|_p=\Big(|v_1|^p+|v_2|^p+\dots\Big)^{1/p}
Put p = 1 and you have L1. Put p = 2 and you have L2. What about a huge p? The biggest entry then dwarfs the rest, so only it survives, which is L∞.
> p = 10: $3^{10}=59049$ and $4^{10}=1048576$. The sum is almost entirely the second, and its 10th root is 4.02. Already nearly 4.
# What makes a rule a proper "size"
Three common-sense conditions. Size is never negative, and only the zero vector has size 0. Doubling the vector doubles its size. And a detour is never shorter than going direct (the <b>triangle inequality</b>): $\|a+b\|\le\|a\|+\|b\|$.
# The order is always the same
$$ \|v\|_\infty\le\|v\|_2\le\|v\|_1
> $4\le5\le7$.
# Why L1 creates zeros in models
Draw all points with size exactly 1. For L2 it is a circle. For L1 it is a diamond with sharp corners sitting on the axes. A corner on an axis is a point where the other coordinate is exactly 0. When a model must stay inside the diamond, it usually ends up touching a corner, so some weights become exactly 0. That is how Lasso drops useless features. A circle has no corners, so Ridge only makes weights small.
# From size to distance
The distance between two points is the size of their difference, using whichever rule you like: $d_p(a,b)=\|a-b\|_p$.
> From (1, 1) to (4, 5) the difference is (3, 4): 7 by taxi, 5 by air.
`);
