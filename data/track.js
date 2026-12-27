/* The whole path. Each course: id, title, book, how its section links are built, chapters.
   A section is "2.4 Complex Numbers"; "~" at the end marks a light section (pass the quick check, then move on).
   route: "econ" = needed for an Econ PhD, "later" = the wider master's level map.
   A course is open on the site when data/practice/<id>.js exists and ready is true. */
var TRACK = {
  courses: [
  { id:"alg", title:"Algebra and Trigonometry", route:"econ", ready:true, hours:180, book:"OpenStax Algebra and Trigonometry 2e", url:"https://openstax.org/books/algebra-and-trigonometry-2e/pages/",
    why:"The language everything else is written in. Finish this and you can skip a separate precalculus course: it covers the same first 11 chapters as OpenStax Precalculus 2e, and chapter 12 there is a preview of calculus that Calculus 1 teaches in full.",
    chapters: [
    {n:1, title:"Prerequisites", secs:["1.1 Real Numbers: Algebra Essentials","1.2 Exponents and Scientific Notation","1.3 Radicals and Rational Exponents","1.4 Polynomials","1.5 Factoring Polynomials","1.6 Rational Expressions"]},
    {n:2, title:"Equations and inequalities", secs:["2.1 The Rectangular Coordinate Systems and Graphs","2.2 Linear Equations in One Variable","2.3 Models and Applications","2.4 Complex Numbers","2.5 Quadratic Equations","2.6 Other Types of Equations","2.7 Linear Inequalities and Absolute Value Inequalities"]},
    {n:3, title:"Functions", secs:["3.1 Functions and Function Notation","3.2 Domain and Range","3.3 Rates of Change and Behavior of Graphs","3.4 Composition of Functions","3.5 Transformation of Functions","3.6 Absolute Value Functions","3.7 Inverse Functions"]},
    {n:4, title:"Linear functions", secs:["4.1 Linear Functions","4.2 Modeling with Linear Functions","4.3 Fitting Linear Models to Data~"]},
    {n:5, title:"Polynomial and rational functions", secs:["5.1 Quadratic Functions","5.2 Power Functions and Polynomial Functions","5.3 Graphs of Polynomial Functions","5.4 Dividing Polynomials","5.5 Zeros of Polynomial Functions","5.6 Rational Functions","5.7 Inverses and Radical Functions","5.8 Modeling Using Variation~"]},
    {n:6, title:"Exponential and logarithmic functions", secs:["6.1 Exponential Functions","6.2 Graphs of Exponential Functions","6.3 Logarithmic Functions","6.4 Graphs of Logarithmic Functions","6.5 Logarithmic Properties","6.6 Exponential and Logarithmic Equations","6.7 Exponential and Logarithmic Models","6.8 Fitting Exponential Models to Data~"]},
    {n:7, title:"The unit circle: sine and cosine functions", secs:["7.1 Angles","7.2 Right Triangle Trigonometry","7.3 Unit Circle","7.4 The Other Trigonometric Functions"]},
    {n:8, title:"Periodic functions", secs:["8.1 Graphs of the Sine and Cosine Functions","8.2 Graphs of the Other Trigonometric Functions~","8.3 Inverse Trigonometric Functions"]},
    {n:9, title:"Trigonometric identities and equations", secs:["9.1 Verifying Trigonometric Identities and Using Trigonometric Identities to Simplify Trigonometric Expressions","9.2 Sum and Difference Identities","9.3 Double-Angle, Half-Angle, and Reduction Formulas","9.4 Sum-to-Product and Product-to-Sum Formulas~","9.5 Solving Trigonometric Equations"]},
    {n:10, title:"Further applications of trigonometry", secs:["10.1 Non-right Triangles: Law of Sines~","10.2 Non-right Triangles: Law of Cosines","10.3 Polar Coordinates","10.4 Polar Coordinates: Graphs~","10.5 Polar Form of Complex Numbers~","10.6 Parametric Equations","10.7 Parametric Equations: Graphs~","10.8 Vectors"]},
    {n:11, title:"Systems of equations and inequalities", secs:["11.1 Systems of Linear Equations: Two Variables","11.2 Systems of Linear Equations: Three Variables","11.3 Systems of Nonlinear Equations and Inequalities: Two Variables","11.4 Partial Fractions","11.5 Matrices and Matrix Operations","11.6 Solving Systems with Gaussian Elimination","11.7 Solving Systems with Inverses","11.8 Solving Systems with Cramer's Rule~"]},
    {n:12, title:"Analytic geometry", secs:["12.1 The Ellipse~","12.2 The Hyperbola~","12.3 The Parabola~","12.4 Rotation of Axes~","12.5 Conic Sections in Polar Coordinates~"]},
    {n:13, title:"Sequences, probability, and counting theory", secs:["13.1 Sequences and Their Notations","13.2 Arithmetic Sequences","13.3 Geometric Sequences","13.4 Series and Their Notations","13.5 Counting Principles","13.6 Binomial Theorem","13.7 Probability"]}
  ]},
  { id:"calc1", title:"Calculus 1", route:"econ", ready:true, hours:110, book:"OpenStax Calculus Volume 1", url:"https://openstax.org/books/calculus-volume-1/pages/", why:"Limits, derivatives and integrals. Marginal cost, marginal utility and every optimization in economics start here.",
    chapters: [
    {n:1, title:"Functions and graphs", st:"Ch 1, Functions and Limits", secs:["1.1 Review of Functions~","1.2 Basic Classes of Functions~","1.3 Trigonometric Functions~","1.4 Inverse Functions~","1.5 Exponential and Logarithmic Functions~"]},
    {n:2, title:"Limits", st:"Ch 1, Functions and Limits", secs:["2.1 A Preview of Calculus","2.2 The Limit of a Function","2.3 The Limit Laws","2.4 Continuity","2.5 The Precise Definition of a Limit"]},
    {n:3, title:"Derivatives", st:"Ch 2, Derivatives (exponentials and logs are in Ch 6)", secs:["3.1 Defining the Derivative","3.2 The Derivative as a Function","3.3 Differentiation Rules","3.4 Derivatives as Rates of Change","3.5 Derivatives of Trigonometric Functions","3.6 The Chain Rule","3.7 Derivatives of Inverse Functions","3.8 Implicit Differentiation","3.9 Derivatives of Exponential and Logarithmic Functions"]},
    {n:4, title:"Applications of derivatives", st:"Ch 3, Applications of Differentiation", secs:["4.1 Related Rates","4.2 Linear Approximations and Differentials","4.3 Maxima and Minima","4.4 The Mean Value Theorem","4.5 Derivatives and the Shape of a Graph","4.6 Limits at Infinity and Asymptotes","4.7 Applied Optimization Problems","4.8 L'Hôpital's Rule","4.9 Newton's Method","4.10 Antiderivatives"]},
    {n:5, title:"Integration", st:"Ch 4, Integrals", secs:["5.1 Approximating Areas","5.2 The Definite Integral","5.3 The Fundamental Theorem of Calculus","5.4 Integration Formulas and the Net Change Theorem","5.5 Substitution","5.6 Integrals Involving Exponential and Logarithmic Functions","5.7 Integrals Resulting in Inverse Trigonometric Functions"]},
    {n:6, title:"Applications of integration", st:"Ch 5, Applications of Integration (growth and hyperbolics are in Ch 6)", secs:["6.1 Areas between Curves","6.2 Determining Volumes by Slicing","6.3 Volumes of Revolution: Cylindrical Shells","6.4 Arc Length of a Curve and Surface Area","6.5 Physical Applications~","6.6 Moments and Centers of Mass~","6.7 Integrals, Exponential Functions, and Logarithms","6.8 Exponential Growth and Decay","6.9 Calculus of the Hyperbolic Functions~"]}
  ]},
  { id:"calc2", title:"Calculus 2", route:"econ", ready:true, hours:100, book:"OpenStax Calculus Volume 2", url:"https://openstax.org/books/calculus-volume-2/pages/", why:"Integration techniques, differential equations and series. Chapters 1 and 2 of this volume repeat the end of Calculus 1, so start at Chapter 3.",
    chapters: [
    {n:3, title:"Techniques of integration", st:"Ch 7, Techniques of Integration", secs:["3.1 Integration by Parts","3.2 Trigonometric Integrals","3.3 Trigonometric Substitution~","3.4 Partial Fractions","3.5 Other Strategies for Integration~","3.6 Numerical Integration","3.7 Improper Integrals"]},
    {n:4, title:"Introduction to differential equations", st:"Ch 9, Differential Equations", secs:["4.1 Basics of Differential Equations","4.2 Direction Fields and Numerical Methods","4.3 Separable Equations","4.4 The Logistic Equation","4.5 First-order Linear Equations"]},
    {n:5, title:"Sequences and series", st:"Ch 11, Sequences, Series, and Power Series", secs:["5.1 Sequences","5.2 Infinite Series","5.3 The Divergence and Integral Tests","5.4 Comparison Tests","5.5 Alternating Series","5.6 Ratio and Root Tests"]},
    {n:6, title:"Power series", st:"Ch 11, Sequences, Series, and Power Series", secs:["6.1 Power Series and Functions","6.2 Properties of Power Series","6.3 Taylor and Maclaurin Series","6.4 Working with Taylor Series"]},
    {n:7, title:"Parametric equations and polar coordinates", st:"Ch 10, Parametric Equations and Polar Coordinates", secs:["7.1 Parametric Equations~","7.2 Calculus of Parametric Curves~","7.3 Polar Coordinates~","7.4 Area and Arc Length in Polar Coordinates~","7.5 Conic Sections~"]}
  ]},
  { id:"calc3", title:"Calculus 3", route:"econ", ready:true, hours:110, book:"OpenStax Calculus Volume 3", url:"https://openstax.org/books/calculus-volume-3/pages/", why:"Many variables at once: partial derivatives, gradients and Lagrange multipliers, which is how economists write consumer and firm problems.",
    chapters: [
    {n:2, title:"Vectors in space", st:"Ch 12, Vectors and the Geometry of Space", secs:["2.1 Vectors in the Plane","2.2 Vectors in Three Dimensions","2.3 The Dot Product","2.4 The Cross Product","2.5 Equations of Lines and Planes in Space","2.6 Quadric Surfaces~","2.7 Cylindrical and Spherical Coordinates~"]},
    {n:3, title:"Vector-valued functions", st:"Ch 13, Vector Functions", secs:["3.1 Vector-Valued Functions and Space Curves~","3.2 Calculus of Vector-Valued Functions","3.3 Arc Length and Curvature~","3.4 Motion in Space~"]},
    {n:4, title:"Differentiation of functions of several variables", st:"Ch 14, Partial Derivatives", secs:["4.1 Functions of Several Variables","4.2 Limits and Continuity","4.3 Partial Derivatives","4.4 Tangent Planes and Linear Approximations","4.5 The Chain Rule","4.6 Directional Derivatives and the Gradient","4.7 Maxima/Minima Problems","4.8 Lagrange Multipliers"]},
    {n:5, title:"Multiple integration", st:"Ch 15, Multiple Integrals", secs:["5.1 Double Integrals over Rectangular Regions","5.2 Double Integrals over General Regions","5.3 Double Integrals in Polar Coordinates","5.4 Triple Integrals","5.5 Triple Integrals in Cylindrical and Spherical Coordinates~","5.6 Calculating Centers of Mass and Moments of Inertia~","5.7 Change of Variables in Multiple Integrals"]},
    {n:6, title:"Vector calculus", st:"Ch 16, Vector Calculus", secs:["6.1 Vector Fields~","6.2 Line Integrals~","6.3 Conservative Vector Fields~","6.4 Green's Theorem~","6.5 Divergence and Curl~","6.6 Surface Integrals~","6.7 Stokes' Theorem~","6.8 The Divergence Theorem~"]},
    {n:7, title:"Second-order differential equations", st:"Second-Order Differential Equations (Ch 17 in many editions)", secs:["7.1 Second-Order Linear Equations","7.2 Nonhomogeneous Linear Equations","7.3 Applications~","7.4 Series Solutions of Differential Equations~"]}
  ]},
  { id:"linalg", title:"Linear algebra", route:"econ", ready:true, hours:100, book:"Hefferon, Linear Algebra (free)", link:"https://textbooks.aimath.org/textbooks/approved-textbooks/hefferon", also:[["Axler, Linear Algebra Done Right (free, for the second, proof-based pass)","https://textbooks.aimath.org/textbooks/approved-textbooks/axler/"]], why:"Systems, matrices, eigenvalues. Regression and almost all of econometrics is linear algebra.",
    gaps:"Not here: numerical methods for big matrices, and proof exercises. Proofs start in the next courses.",
    chapters: [
    {n:1, title:"Linear systems", bk:"Chapter One", secs:["1.1 Row Reduction","1.2 How Many Solutions?","1.3 Reduced Echelon Form"]},
    {n:2, title:"Matrices", bk:"Chapter Three, Matrix Operations", secs:["2.1 Matrix Products","2.2 Inverses","2.3 Transposes, LU and Special Matrices"]},
    {n:3, title:"Vector spaces", bk:"Chapter Two", secs:["3.1 Subspaces","3.2 Span and Independence","3.3 Basis and Dimension","3.4 Rank and the Four Subspaces"]},
    {n:4, title:"Linear maps", bk:"Chapter Three", secs:["4.1 Linear Maps","4.2 The Matrix of a Map","4.3 Change of Basis"]},
    {n:5, title:"Determinants", bk:"Chapter Four", secs:["5.1 Computing Determinants","5.2 What Determinants Tell You"]},
    {n:6, title:"Eigenvalues", bk:"Chapter Five", secs:["6.1 Eigenvalues and Eigenvectors","6.2 Diagonalization","6.3 Markov Chains and Long-Run Growth"]},
    {n:7, title:"Orthogonality and least squares", bk:"Chapter Three, Projection", secs:["7.1 Projections","7.2 Gram-Schmidt and Orthogonal Matrices","7.3 Least Squares"]},
    {n:8, title:"Symmetric matrices", bk:"not in Hefferon; use Axler, Chapter 7", secs:["8.1 The Spectral Theorem","8.2 Quadratic Forms and Definite Matrices","8.3 Singular Values~"]}
  ]},
  { id:"proofs", title:"Introduction to proofs", route:"econ", ready:true, hours:80, book:"Hammack, Book of Proof (free)", link:"https://textbooks.aimath.org/textbooks/approved-textbooks/hammack/", why:"The switch from computing answers to proving statements. It comes right after linear algebra, so that you can start real analysis early.",
    chapters: [
    {n:1, title:"Sets and logic", bk:"Chapters 1 and 2", secs:["1.1 Sets and Subsets","1.2 Set Operations","1.3 Logic","1.4 Quantifiers"]},
    {n:2, title:"Direct proof and contrapositive", bk:"Chapters 4 and 5", secs:["2.1 Direct Proof","2.2 Cases and Congruence","2.3 Contrapositive"]},
    {n:3, title:"Contradiction and other proofs", bk:"Chapters 6 to 9", secs:["3.1 Contradiction","3.2 If and Only If, and Uniqueness","3.3 Proofs About Sets","3.4 Counterexamples"]},
    {n:4, title:"Induction", bk:"Chapter 10", secs:["4.1 Induction","4.2 Inequalities and Strong Induction"]},
    {n:5, title:"Relations and functions", bk:"Chapters 11 and 12", secs:["5.1 Equivalence Relations","5.2 Orders and Preferences","5.3 Injective and Surjective","5.4 Images and Preimages"]},
    {n:6, title:"Cardinality", bk:"Chapter 14", secs:["6.1 Countable Sets","6.2 Uncountable Sets"]}
  ]},
  { id:"real", title:"Real analysis", route:"econ", ready:true, hours:160, book:"Lebl, Basic Analysis (free)", link:"https://textbooks.aimath.org/textbooks/approved-textbooks/lebl-ra/", why:"Calculus proved from the ground up. Harvard says that most successful applicants have taken it, so take it for credit as well.",
    gaps:"Not here: line integrals as proofs and general infinite-dimensional spaces. Measure theory below picks up the second.",
    chapters: [
    {n:1, title:"Real numbers", bk:"Chapter 1", secs:["1.1 Sup and Inf","1.2 Completeness","1.3 Absolute Value and Bounds"]},
    {n:2, title:"Sequences and series", bk:"Chapter 2", secs:["2.1 Limits of Sequences","2.2 Limit Rules and Monotone Sequences","2.3 Subsequences","2.4 Cauchy Sequences","2.5 Series"]},
    {n:3, title:"Continuous functions", bk:"Chapter 3", secs:["3.1 Limits of Functions","3.2 Continuity","3.3 Extreme and Intermediate Values","3.4 Uniform Continuity"]},
    {n:4, title:"The derivative", bk:"Chapter 4", secs:["4.1 The Derivative","4.2 The Mean Value Theorem","4.3 Taylor's Theorem"]},
    {n:5, title:"The Riemann integral", bk:"Chapter 5", secs:["5.1 Upper and Lower Sums","5.2 Integrable Functions","5.3 The Fundamental Theorem"]},
    {n:6, title:"Sequences of functions", bk:"Chapter 6", secs:["6.1 Pointwise and Uniform Convergence","6.2 Switching Limits"]},
    {n:7, title:"Metric spaces", bk:"Chapter 7", secs:["7.1 Metrics","7.2 Open and Closed Sets","7.3 Compactness","7.4 Completeness and Contractions"]},
    {n:8, title:"Several variables", bk:"Volume II, chapters 8 to 10", secs:["8.1 The Derivative as a Linear Map","8.2 Inverse and Implicit Functions","8.3 Taylor and Second-Order Conditions","8.4 Switching the Order of Integration~"]}
  ]},
  { id:"stats", title:"Statistics", route:"econ", ready:true, hours:80, book:"OpenStax Introductory Statistics 2e", url:"https://openstax.org/books/introductory-statistics-2e/pages/", link:"https://openstax.org/details/books/introductory-statistics-2e", site:"stats/index.html", why:"The idea of inference, before the calculus version. Your Chapter 1 explainer is already on the site.",
    chapters: [
    {n:1, title:"Sampling and data", secs:["1.1 Definitions of Statistics, Probability, and Key Terms","1.2 Data, Sampling, and Variation in Data and Sampling","1.3 Frequency, Frequency Tables, and Levels of Measurement","1.4 Experimental Design and Ethics"]},
    {n:2, title:"Descriptive statistics", secs:["2.1 Stem-and-Leaf Graphs (Stemplots), Line Graphs, and Bar Graphs~","2.2 Histograms, Frequency Polygons, and Time Series Graphs~","2.3 Measures of the Location of the Data","2.4 Box Plots~","2.5 Measures of the Center of the Data","2.6 Skewness and the Mean, Median, and Mode~","2.7 Measures of the Spread of the Data"]},
    {n:3, title:"Probability topics", secs:["3.1 Terminology","3.2 Independent and Mutually Exclusive Events","3.3 Two Basic Rules of Probability","3.4 Contingency Tables","3.5 Tree and Venn Diagrams"]},
    {n:4, title:"Discrete random variables", secs:["4.1 Probability Distribution Function (PDF) for a Discrete Random Variable","4.2 Mean or Expected Value and Standard Deviation","4.3 Binomial Distribution","4.4 Geometric Distribution~","4.5 Hypergeometric Distribution~","4.6 Poisson Distribution~"]},
    {n:5, title:"Continuous random variables", secs:["5.1 Continuous Probability Functions","5.2 The Uniform Distribution","5.3 The Exponential Distribution"]},
    {n:6, title:"The normal distribution", secs:["6.1 The Standard Normal Distribution","6.2 Using the Normal Distribution"]},
    {n:7, title:"The central limit theorem", secs:["7.1 The Central Limit Theorem for Sample Means (Averages)","7.2 The Central Limit Theorem for Sums~","7.3 Using the Central Limit Theorem"]},
    {n:8, title:"Confidence intervals", secs:["8.1 A Single Population Mean using the Normal Distribution","8.2 A Single Population Mean using the Student t Distribution","8.3 A Population Proportion"]},
    {n:9, title:"Hypothesis testing with one sample", secs:["9.1 Null and Alternative Hypotheses","9.2 Outcomes and the Type I and Type II Errors","9.3 Probability Distribution Needed for Hypothesis Testing","9.4 Rare Events, the Sample, Decision and Conclusion","9.5 Additional Information and Full Hypothesis Test Examples"]},
    {n:10, title:"Hypothesis testing with two samples", secs:["10.1 Two Population Means with Unknown Standard Deviations","10.2 Two Population Means with Known Standard Deviations~","10.3 Comparing Two Independent Population Proportions","10.4 Matched or Paired Samples"]},
    {n:11, title:"The chi-square distribution", secs:["11.1 Facts About the Chi-Square Distribution~","11.2 Goodness-of-Fit Test","11.3 Test of Independence","11.4 Test for Homogeneity~","11.5 Comparison of the Chi-Square Tests~","11.6 Test of a Single Variance~"]},
    {n:12, title:"Linear regression and correlation", secs:["12.1 Linear Equations~","12.2 Scatter Plots~","12.3 The Regression Equation","12.4 Testing the Significance of the Correlation Coefficient","12.5 Prediction~","12.6 Outliers~"]},
    {n:13, title:"F distribution and one-way ANOVA", secs:["13.1 One-Way ANOVA~","13.2 The F Distribution and the F-Ratio~","13.3 Facts About the F Distribution~","13.4 Test of Two Variances~"]}
  ]},
  { id:"prob", title:"Probability and mathematical statistics", route:"econ", ready:true, hours:130, book:"Grinstead and Snell, Introduction to Probability (free)", link:"https://textbooks.aimath.org/textbooks/approved-textbooks/grinstead-snell/", also:[["MIT 18.05 readings, for estimation and tests (free)","https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials"]], why:"Probability with calculus: densities, expectation, joint distributions, estimators and likelihood. The American Economic Association lists probability and mathematical statistics as part of the minimum for a PhD.",
    gaps:"Not here: martingales (measure theory has a first look), Brownian motion, time series and causal inference methods beyond the basics. A PhD's own econometrics courses teach these.",
    chapters: [
    {n:1, title:"Counting and conditioning", bk:"Chapters 3 and 4", secs:["1.1 Counting","1.2 Bayes With Several Causes","1.3 Independence and Traps"]},
    {n:2, title:"Random variables", bk:"Chapters 2, 5, 6 and 10", secs:["2.1 Densities and Distribution Functions","2.2 Expectation and Variance","2.3 Functions of a Random Variable","2.4 Moment Generating Functions","2.5 Jensen's Inequality and Risk"]},
    {n:3, title:"Joint distributions", bk:"Chapters 4 to 7", secs:["3.1 Joint and Marginal Densities","3.2 Covariance and Correlation","3.3 Conditional Expectation","3.4 The Joint Normal","3.5 Changing Variables"]},
    {n:4, title:"Limit theorems", bk:"Chapters 8 and 9", secs:["4.1 Inequalities and the Law of Large Numbers","4.2 The Central Limit Theorem and the Delta Method"]},
    {n:5, title:"Estimation", bk:"not in Grinstead and Snell; use the MIT 18.05 readings", link:"https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials", secs:["5.1 Bias and Mean Squared Error","5.2 Maximum Likelihood","5.3 Moments, Information and the Best Variance","5.4 Bayesian Estimation","5.5 Sufficient Statistics"]},
    {n:6, title:"Tests and intervals", bk:"not in Grinstead and Snell; use the MIT 18.05 readings", link:"https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials", secs:["6.1 Power and the Neyman-Pearson Idea","6.2 Likelihood Ratios and Intervals"]},
    {n:7, title:"Markov chains and Poisson processes", bk:"Chapter 11", secs:["7.1 Transition Probabilities","7.2 Absorption and Waiting","7.3 Long-Run Behavior","7.4 The Poisson Process~"]},
    {n:8, title:"The linear regression model", bk:"not in Grinstead and Snell, so use the examples here", secs:["8.1 Least Squares With Matrices","8.2 Gauss-Markov and Standard Errors","8.3 When a Regression Misleads"]}
  ]},
  { id:"opt", title:"Optimization for economics", route:"econ", ready:true, hours:130, book:"Boyd and Vandenberghe, Convex Optimization (free)", link:"https://web.stanford.edu/~boyd/cvxbook/", also:[["Sargent and Stachurski, Dynamic Programming (free)","https://dp.quantecon.org/"],["Osborne and Rubinstein, A Course in Game Theory (free after you register)","https://books.osborne.economics.utoronto.ca/"]], why:"What first-year microeconomics and macroeconomics use every day, ending with the topics of Harvard's own math camp and the games in its micro course.",
    gaps:"Not here: numerical algorithms, stochastic calculus, and mechanism design beyond simple cases.",
    chapters: [
    {n:1, title:"Convexity", bk:"Chapters 2 and 3", secs:["1.1 Convex Sets","1.2 Concave and Convex Functions","1.3 The Hessian Test","1.4 Quasiconcavity"]},
    {n:2, title:"Constrained optimization", bk:"Chapter 5", secs:["2.1 Lagrange Multipliers","2.2 Kuhn-Tucker Conditions","2.3 Shadow Prices","2.4 Consumers and Firms"]},
    {n:3, title:"Comparative statics", bk:"not in Boyd, so use the examples here", secs:["3.1 The Implicit Function Theorem","3.2 The Envelope Theorem","3.3 Duality"]},
    {n:4, title:"Existence", bk:"Chapter 2 for separation; the rest isn't in Boyd", secs:["4.1 The Theorem of the Maximum","4.2 Fixed Points and Equilibrium","4.3 Separation and Linear Programs"]},
    {n:5, title:"Dynamic programming", bk:"not in Boyd; use Sargent and Stachurski", secs:["5.1 Backward Induction","5.2 The Bellman Equation","5.3 The Euler Equation and Growth","5.4 Stopping and Search"]},
    {n:6, title:"Dynamics in macroeconomics", bk:"not in Boyd, so use the examples here", secs:["6.1 Optimal Control","6.2 Growth in Continuous Time","6.3 Expectations and Loglinear Models"]},
    {n:7, title:"Games and information", bk:"not in Boyd; use Osborne and Rubinstein, A Course in Game Theory", link:"https://books.osborne.economics.utoronto.ca/", secs:["7.1 Nash Equilibrium","7.2 Games Over Time","7.3 Auctions and Hidden Information"]}
  ]},
  { id:"ode", title:"Differential equations", route:"econ", ready:true, hours:80, book:"Lebl, Notes on Diffy Qs (free)", link:"https://textbooks.aimath.org/textbooks/approved-textbooks/lebl-de/", why:"On the American Economic Association's PhD minimum list, and the backbone of growth models. Stewart only introduces the subject, so this needs its own book.",
    gaps:"Not here: partial differential equations beyond the heat and wave equations, and stochastic differential equations.",
    chapters: [
    {n:1, title:"First-order equations", bk:"Chapter 1", secs:["1.1 Separable Equations","1.2 Linear Equations and Integrating Factors","1.3 Equilibrium, Stability and the Solow Model","1.4 Exact and Bernoulli Equations~","1.5 Euler's Method and Uniqueness"]},
    {n:2, title:"Higher-order linear equations", bk:"Chapter 2", secs:["2.1 Constant Coefficients","2.2 Undetermined Coefficients and Resonance","2.3 The Wronskian and Variation of Parameters~","2.4 Vibrations~"]},
    {n:3, title:"Systems and phase planes", bk:"Chapters 3 and 8", secs:["3.1 Linear Systems","3.2 Phase Planes","3.3 Nonlinear Systems","3.4 Saddle Paths in Economics"]},
    {n:4, title:"Laplace transforms", bk:"Chapter 6", secs:["4.1 The Transform~","4.2 Solving Equations With It~","4.3 Shifts and Final Values~"]},
    {n:5, title:"Difference equations", bk:"not in this book, so use the examples here", secs:["5.1 First-Order Difference Equations","5.2 Second-Order Difference Equations","5.3 Cobwebs, Stability and Systems"]},
    {n:6, title:"Fourier series", bk:"Chapter 4", secs:["6.1 Fourier Coefficients~","6.2 Convergence~","6.3 The Heat and Wave Equations~"]}
  ]},
  { id:"metrics", title:"First-year econometrics", route:"econ", ready:true, hours:90, book:"Cunningham, Causal Inference: The Mixtape (online version)", link:"https://mixtape.scunning.com/", also:[["Hansen, Econometrics (to buy or borrow)","https://users.ssc.wisc.edu/~bhansen/econometrics"]], why:"The topics of Harvard's two first-year econometrics courses, Economics 2120 and 2140: large samples, cause and effect, decisions and shrinkage. Doing this early also helps you read papers and work as a research assistant.",
    gaps:"Not here: time series, dynamic panel models, moment inequalities and coding with real data. Learn R, Python or Stata next to this course, because research assistants need it.",
    chapters: [
    {n:1, title:"Large samples", bk:"not in the Mixtape; see Hansen on large samples, GMM and the bootstrap", secs:["1.1 Convergence and the Delta Method","1.2 GMM and Robust Errors","1.3 The Bootstrap and Clusters"]},
    {n:2, title:"Cause and effect", bk:"the chapters on potential outcomes, unconfoundedness, instruments, discontinuity and difference-in-differences", secs:["2.1 Potential Outcomes and Experiments","2.2 Comparing Like With Like","2.3 Instruments and Compliers","2.4 Before and After, and Cutoffs"]},
    {n:3, title:"Decisions, shrinkage and choice", bk:"not in the Mixtape; see Hansen on shrinkage, choice models and kernels", secs:["3.1 Decision Theory","3.2 Shrinkage, Ridge and Lasso","3.3 Choice Models and Kernels"]}
  ]},
  { id:"gre", title:"GRE math", route:"econ", ready:true, hours:25, book:"ETS, GRE Math Review (free)", link:"https://www.in.ets.org/pdfs/gre/gre-math-review.pdf", also:[["Khan Academy videos for the GRE (free)","https://www.ets.org/gre/test-takers/general-test/prepare/khan-prep-videos.html"]], why:"Harvard requires the GRE. The math part uses only arithmetic, algebra, geometry and data, but it is about speed and traps. You can do this course any time after Algebra. Scores are valid for five years at most.",
    gaps:"Not here: full timed tests, and the verbal and writing parts. Take the official practice tests for those.",
    chapters: [
    {n:1, title:"Quantitative reasoning", bk:"the whole Math Review", secs:["1.1 Quantitative Comparison","1.2 Numbers and Percents","1.3 Geometry","1.4 Word Problems and Data"]}
  ]},
  { id:"measure", title:"Measure theory and integration", route:"econ", optional:true, ready:true, hours:150, book:"Axler, Measure, Integration & Real Analysis (free)", link:"https://link.springer.com/book/10.1007/978-3-030-33143-6", why:"Optional. Harvard's economics department calls a full year of real analysis especially impressive, and this is the natural second term. It also helps with econometrics and theory.",
    gaps:"The core only. Not here: the Radon–Nikodym theorem proved in full, Fourier transforms, and Banach space theorems.",
    chapters: [
    {n:1, title:"Measures", bk:"Chapter 2", secs:["1.1 Outer Measure and Null Sets","1.2 Sigma-Algebras and Measures","1.3 Measurable Functions"]},
    {n:2, title:"Integration", bk:"Chapter 3", secs:["2.1 The Lebesgue Integral","2.2 Convergence Theorems"]},
    {n:3, title:"Products and function spaces", bk:"Chapters 5 to 9 and 12", secs:["3.1 Product Measures","3.2 Lp Spaces","3.3 Hilbert Spaces","3.4 Densities and Conditional Expectation"]}
  ]},
  { id:"disc", ready:true, title:"Discrete math and number theory", route:"later", hours:110, book:"Levin, Discrete Mathematics (free)", link:"https://textbooks.aimath.org/textbooks/approved-textbooks/levin/", also:[["Stein, Elementary Number Theory (free)","https://textbooks.aimath.org/textbooks/approved-textbooks/stein/"]],
    gaps:"The core only. Not here: network flows, Ramsey theory, quadratic reciprocity in depth, and analytic number theory.",
    chapters: [
    {n:1, title:"Counting", bk:"the chapters on counting in Levin", secs:["1.1 Combinations","1.2 Inclusion-Exclusion and Pigeonhole","1.3 Stars and Bars"]},
    {n:2, title:"Recurrences and graphs", bk:"the chapters on sequences and graph theory in Levin", secs:["2.1 Recurrences and Generating Functions","2.2 Graphs and Trees","2.3 Circuits, Planar Graphs and Coloring"]},
    {n:3, title:"Number theory", bk:"Stein, Chapters 1 to 4", secs:["3.1 Divisors and Euclid's Algorithm","3.2 Congruences","3.3 Fermat, Euler and RSA","3.4 Primitive Roots and Squares"]}
  ]},
  { id:"absalg", ready:true, title:"Abstract algebra", route:"later", hours:160, book:"Judson, Abstract Algebra: Theory and Applications (free)", link:"https://textbooks.aimath.org/textbooks/approved-textbooks/judson/",
    gaps:"The core only. Not here: representation theory. Graduate algebra goes further on groups, modules and Galois theory.",
    chapters: [
    {n:1, title:"Groups", bk:"Chapters 3 to 6", secs:["1.1 Groups and Subgroups","1.2 Cyclic Groups","1.3 Permutations","1.4 Cosets and Lagrange's Theorem"]},
    {n:2, title:"Quotients and structure", bk:"Chapters 9 to 15", secs:["2.1 Homomorphisms","2.2 Normal Subgroups and Quotients","2.3 Finite Abelian Groups","2.4 Group Actions and Sylow"]},
    {n:3, title:"Rings", bk:"Chapters 16 to 18", secs:["3.1 Rings and Domains","3.2 Ideals and Quotient Rings","3.3 Polynomials and Factoring"]},
    {n:4, title:"Fields", bk:"Chapters 21 to 23", secs:["4.1 Field Extensions","4.2 Finite Fields","4.3 Galois Theory"]}
  ]},
  { id:"complex", ready:true, title:"Complex analysis", route:"later", hours:120, book:"Beck and others, A First Course in Complex Analysis (free)", link:"https://textbooks.aimath.org/textbooks/approved-textbooks/beck-marchesi-pixton-sabalka/",
    gaps:"The core only. Not here: the Riemann mapping theorem, analytic continuation and special functions.",
    chapters: [
    {n:1, title:"Complex numbers", bk:"Chapter 1", secs:["1.1 Arithmetic and Polar Form","1.2 Powers, Roots, and Regions"]},
    {n:2, title:"Functions", bk:"Chapters 2, 3, and 6", secs:["2.1 Derivatives and Harmonic Functions","2.2 Exponential and Logarithm","2.3 Möbius Transformations~"]},
    {n:3, title:"Integration", bk:"Chapters 4 and 5", secs:["3.1 Integrals Along Paths","3.2 Cauchy's Theorem and Formula","3.3 Liouville and the Maximum Principle"]},
    {n:4, title:"Series and residues", bk:"Chapters 7 to 9", secs:["4.1 Taylor and Laurent Series","4.2 Residues","4.3 Real Integrals and Counting Zeros"]}
  ]},
  { id:"topo", ready:true, title:"Topology", route:"later", hours:160, book:"Hatcher, Algebraic Topology and his point-set notes (free)", link:"https://pi.math.cornell.edu/~hatcher/AT/ATpage.html",
    gaps:"The core only. Not here: proofs of the Tychonoff and metrization theorems, cohomology, and smooth manifolds.",
    chapters: [
    {n:1, title:"Spaces and maps", bk:"Point-set notes, chapter 1", secs:["1.1 Open Sets and Bases","1.2 Closure and Interior","1.3 Continuity and Homeomorphisms"]},
    {n:2, title:"Properties of spaces", bk:"Point-set notes, chapters 2 to 4", secs:["2.1 Connectedness","2.2 Compactness","2.3 Hausdorff Spaces and Quotients"]},
    {n:3, title:"Algebraic topology", bk:"Algebraic Topology, chapters 1 and 2", secs:["3.1 Loops and the Fundamental Group","3.2 Van Kampen and Covering Spaces","3.3 Homology and Euler Characteristic"]}
  ]},
  { id:"gradalg", ready:true, title:"Graduate algebra", route:"later", hours:180, book:"Milne, Group Theory, Fields and Galois Theory, and Algebraic Geometry notes (free)", link:"https://www.jmilne.org/math/CourseNotes",
    gaps:"A first pass, not a full graduate year. Not here: homological algebra, representation theory and algebraic geometry past the Nullstellensatz. Work through the book's own exercises before a qualifying exam.",
    chapters: [
    {n:1, title:"Groups", bk:"Group Theory, chapters 5 and 6", secs:["1.1 Sylow Theorems at Work","1.2 Solvable Groups and Series"]},
    {n:2, title:"Modules", bk:"Ash, Abstract Algebra: The Basic Graduate Year, chapter on modules", secs:["2.1 Modules over a PID","2.2 Canonical Forms","2.3 Exact Sequences and Tensor Products"]},
    {n:3, title:"Galois theory", bk:"Fields and Galois Theory, chapters 2 to 5", secs:["3.1 Splitting Fields and Separability","3.2 The Galois Correspondence","3.3 Radicals and Constructions"]},
    {n:4, title:"Commutative algebra", bk:"Algebraic Geometry, chapters 1 and 2", secs:["4.1 Noetherian Rings and Localization","4.2 The Nullstellensatz"]}
  ]},
  { id:"thesis", guide:"masters.html", title:"Master's project", route:"later", hours:200, topics:["Pick one area","Read one research paper closely","Write a 20 to 40 page exposition with your own examples and full proofs"]}
  ]
};
(function(T){
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’':,.()]/g,"").replace(/[\/\s]+/g,"-");
  T.sec = {}; T.chap = {};
  T.courses.forEach(c => (c.chapters||[]).forEach(ch => { ch.key = `${c.id}-${ch.n}`; ch.course = c; T.chap[ch.key] = ch;
    ch.secs = ch.secs.map(raw => { const light = raw.endsWith("~"), t = light ? raw.slice(0,-1) : raw, i = t.indexOf(" "), id = t.slice(0,i), title = t.slice(i+1); const s = {id, title, light, key:`${c.id}-${id}`, chapter:ch, course:c, url: c.url ? `${c.url}${id.replace(".","-")}-${slug(title)}` : ch.link || c.link}; T.sec[s.key] = s; return s }) }));
  if(typeof module !== "undefined" && module.exports) module.exports = T;
})(TRACK);
