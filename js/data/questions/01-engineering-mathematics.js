'use strict';

const ENGINEERING_MATHEMATICS_QUESTIONS = [
        {
          id: '2026-CS1-Q11', year: 2026, paper: 'CS1', qno: 'Q.11', sectionId: 'eng-math', subtopic: 'Probability and Statistics', type: 'MCQ', marks: 1,
          question: 'An urn contains one red ball and one blue ball. At each step, a ball is picked uniformly at random from the urn, and this ball together with another ball of the same color is put back in the urn. The probability that there are equal number of red and blue balls after two steps is:',
          options: [{ key: 'A', text: '1/4' }, { key: 'B', text: '1/3' }, { key: 'C', text: '1/2' }, { key: 'D', text: '2/3' }],
          answer: 'B',
          explanation: 'Initially (1R, 1B). To obtain (2R, 2B) after 2 steps, we must draw one red and one blue ball in either order: P(R then B) + P(B then R) = (1/2)(1/3) + (1/2)(1/3) = 1/3.'
        },
        {
          id: '2026-CS1-Q58', year: 2026, paper: 'CS1', qno: 'Q.58', sectionId: 'eng-math', subtopic: 'Probability and Statistics', type: 'NAT', marks: 2,
          question: 'Let X be a random variable which takes values in the set {1, 2, 3, 4, 5, 6, 7, 8}. Further, Pr(X = 1) = Pr(X = 2) = Pr(X = 5) = Pr(X = 7) = 1/6 and Pr(X = 3) = Pr(X = 4) = Pr(X = 6) = Pr(X = 8) = 1/12. The expected value of X, denoted by E[X], is equal to ________. (Rounded off to two decimal places)',
          answer: '4.25', natRange: [4.25, 4.25],
          explanation: 'E[X] = (1 + 2 + 5 + 7) × (1/6) + (3 + 4 + 6 + 8) × (1/12) = 15/6 + 21/12 = 51/12 = 4.25.'
        },
        {
          id: '2026-CS1-Q12', year: 2026, paper: 'CS1', qno: 'Q.12', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'MCQ', marks: 1,
          question: 'Consider 4 × 4 matrices with their elements from {0, 1}. The number of such matrices with an even number of 1s in every row and every column is:',
          options: [{ key: 'A', text: '512' }, { key: 'B', text: '1025' }, { key: 'C', text: '1023' }, { key: 'D', text: '255' }],
          answer: 'A',
          explanation: 'The top-left 3 × 3 submatrix can be filled arbitrarily in 2⁹ = 512 ways. Each entry in the last row and last column is uniquely forced by parity.'
        },
        {
          id: '2026-CS1-Q57', year: 2026, paper: 'CS1', qno: 'Q.57', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'NAT', marks: 2,
          question: 'Let G be an undirected graph, which is a path on 8 vertices. The number of matchings in G is ________. (Answer in integer)',
          answer: '34', natRange: [34, 34],
          explanation: 'For path Pₙ, matchings satisfy Fibonacci recurrence M(n) = M(n−1) + M(n−2) with M(1)=1, M(2)=2 ⇒ M(8) = 34.'
        },
        {
          id: '2026-CS2-Q11', year: 2026, paper: 'CS2', qno: 'Q.11', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'MCQ', marks: 1,
          question: 'For two different persons x and y, the predicate M(x, y) denotes that x knows y. Consider the statement:\n"There is a person who does not know anyone else, but that person is known by everyone else."\nWhich one of the following expressions represents the above statement?',
          options: [
            { key: 'A', text: '(∃y)(∀x)((x ≠ y) → (M(x, y) ∧ ¬M(y, x)))' },
            { key: 'B', text: '(∀y)(∃x)((x ≠ y) → (M(x, y) ∧ ¬M(y, x)))' },
            { key: 'C', text: '(∃y)(∃x)((x ≠ y) → (M(x, y) ∧ ¬M(y, x)))' },
            { key: 'D', text: '(∀y)(∀x)((x ≠ y) → (M(x, y) ∧ ¬M(y, x)))' }
          ],
          answer: 'A',
          explanation: 'There exists one person y such that for every other person x (x ≠ y), x knows y and y does not know x.'
        },
        {
          id: '2026-CS2-Q62', year: 2026, paper: 'CS2', qno: 'Q.62', sectionId: 'eng-math', subtopic: 'Linear Algebra', type: 'NAT', marks: 2,
          question: 'The determinant of a 4 × 4 matrix A is 3. The value of the determinant of 2A is ________. (Answer in integer)',
          answer: '48', natRange: [48, 48],
          explanation: 'For an n × n matrix, det(kA) = kⁿ · det(A). Here det(2A) = 2⁴ × 3 = 48.'
        },
        {
          id: '2025-CS1-Q41', year: 2025, paper: 'CS1', qno: 'Q.41', sectionId: 'eng-math', subtopic: 'Linear Algebra', type: 'MCQ', marks: 2,
          question: 'Let A be the 2 × 2 matrix [[1, 1], [1, −1]]. What are the eigenvalues of the matrix A¹³?',
          options: [{ key: 'A', text: '1, −1' }, { key: 'B', text: '2√2, −2√2' }, { key: 'C', text: '4√2, −4√2' }, { key: 'D', text: '64√2, −64√2' }],
          answer: 'D',
          explanation: 'Eigenvalues of A satisfy λ² − 2 = 0 ⇒ λ = ±√2. Thus eigenvalues of A¹³ are (±√2)¹³ = ±64√2.'
        },
        {
          id: '2024-CS1-Q11', year: 2024, paper: 'CS1', qno: 'Q.11', sectionId: 'eng-math', subtopic: 'Calculus', type: 'MCQ', marks: 1,
          question: 'Let f: ℝ → ℝ be a function such that f(x) = max{x, x³}, x ∈ ℝ. The set of all points where f(x) is NOT differentiable is:',
          options: [{ key: 'A', text: '{−1, 1, 2}' }, { key: 'B', text: '{−2, −1, 1}' }, { key: 'C', text: '{0, 1}' }, { key: 'D', text: '{−1, 0, 1}' }],
          answer: 'D',
          explanation: 'x and x³ intersect at x = −1, 0, and 1 with different derivatives (1 vs 3x²), creating sharp corners at {−1, 0, 1}.'
        },
        {
          id: '2024-CS2-Q34', year: 2024, paper: 'CS2', qno: 'Q.34', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'NAT', marks: 1,
          question: 'Let P be the partial order defined on the set {1, 2, 3, 4} as follows:\nP = {(x, x) | x ∈ {1, 2, 3, 4}} ∪ {(1, 2), (3, 2), (3, 4)}\nThe number of total orders on {1, 2, 3, 4} that contain P is ________.',
          answer: '5', natRange: [5, 5],
          explanation: 'The 5 linear extensions respecting 1 < 2, 3 < 2, and 3 < 4 are: (1,3,2,4), (1,3,4,2), (3,1,2,4), (3,1,4,2), and (3,4,1,2).'
        },
        {
          id: '2023-CS-Q51', year: 2023, paper: 'CS', qno: 'Q.51', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'MSQ', marks: 2,
          question: 'Let X be a set and 2^X denote the powerset of X. Define a binary operation Δ on 2^X as A Δ B = (A − B) ∪ (B − A). Let H = (2^X, Δ). Which of the following statements about H is/are correct?',
          options: [
            { key: 'A', text: 'H is a group.' },
            { key: 'B', text: 'Every element in H has an inverse, but H is NOT a group.' },
            { key: 'C', text: 'For every A ∈ 2^X, the inverse of A is the complement of A.' },
            { key: 'D', text: 'For every A ∈ 2^X, the inverse of A is A.' }
          ],
          answer: ['A', 'D'],
          explanation: 'Symmetric difference Δ is closed and associative with identity ∅, and A Δ A = ∅ makes every set its own inverse.'
        },
        {
          id: '2021-CS1-Q16', year: 2021, paper: 'CS1', qno: 'Q.16', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'NAT', marks: 1,
          question: 'In an undirected connected planar graph G, there are eight vertices and five faces. The number of edges in G is ________.',
          answer: '11', natRange: [11, 11],
          explanation: 'By Euler’s formula V − E + F = 2 ⇒ E = 8 + 5 − 2 = 11.'
        },
        {
          id: '2017-CS2-Q48', year: 2017, paper: 'CS2', qno: 'Q.48', sectionId: 'eng-math', subtopic: 'Probability and Statistics', type: 'NAT', marks: 2,
          question: 'If a random variable X has a Poisson distribution with mean 5, then the expectation E[(X + 2)²] equals ________.',
          answer: '54', natRange: [54, 54],
          explanation: 'For Poisson(λ = 5), E[X] = 5 and Var(X) = 5, so E[X²] = 5 + 25 = 30. Thus E[(X + 2)²] = E[X²] + 4E[X] + 4 = 30 + 20 + 4 = 54.'
        },
        {
          id: '2016-CS1-Q5', year: 2016, paper: 'CS1', qno: 'Q.5', sectionId: 'eng-math', subtopic: 'Linear Algebra', type: 'NAT', marks: 1,
          question: 'Two eigenvalues of a 3 × 3 real matrix P are (2 + √(−1)) and 3. The determinant of P is ________.',
          answer: '15', natRange: [15, 15],
          explanation: 'Complex eigenvalues of a real matrix occur in conjugate pairs, so the eigenvalues are 2 + i, 2 − i, and 3. Determinant = (2 + i)(2 − i) × 3 = 5 × 3 = 15.'
        },
        {
          id: '2015-CS1-Q12', year: 2015, paper: 'CS1', qno: 'Q.12', sectionId: 'eng-math', subtopic: 'Calculus', type: 'MCQ', marks: 1,
          question: 'The limit lim_{x → ∞} x^(1/x) is:',
          options: [{ key: 'A', text: '∞' }, { key: 'B', text: '0' }, { key: 'C', text: '1' }, { key: 'D', text: 'Not defined' }],
          answer: 'C',
          explanation: 'Let y = x^(1/x) ⇒ ln(y) = (ln x)/x. By L’Hôpital’s rule, lim_{x→∞} (ln x)/x = lim (1/x)/1 = 0, so y → e⁰ = 1.'
        },
        {
          id: '2015-CS2-Q58', year: 2015, paper: 'CS2', qno: 'Q.58', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'NAT', marks: 2,
          question: 'The number of onto functions (surjective functions) from set X = {1, 2, 3, 4} to set Y = {a, b, c} is ________.',
          answer: '36', natRange: [36, 36],
          explanation: 'By Inclusion-Exclusion: 3⁴ − C(3,1)·2⁴ + C(3,2)·1⁴ = 81 − 48 + 3 = 36.'
        },
        {
          id: '2014-CS1-Q48', year: 2014, paper: 'CS1', qno: 'Q.48', sectionId: 'eng-math', subtopic: 'Probability and Statistics', type: 'NAT', marks: 2,
          question: 'Four fair six-sided dice are rolled. The probability that the sum of the results being 22 is X / 1296. The value of X is ________.',
          answer: '10', natRange: [10, 10],
          explanation: 'Sum of 22 means subtracting 2 from the max sum 24 across 4 dice: permutations of (4,6,6,6) give 4 ways and (5,5,6,6) give 6 ways. Total X = 10.'
        },
        {
          id: '2014-CS3-Q5', year: 2014, paper: 'CS3', qno: 'Q.5', sectionId: 'eng-math', subtopic: 'Linear Algebra', type: 'NAT', marks: 1,
          question: 'If V₁ and V₂ are 4-dimensional subspaces of a 6-dimensional vector space V, then the smallest possible dimension of V₁ ∩ V₂ is ________.',
          answer: '2', natRange: [2, 2],
          explanation: 'dim(V₁ + V₂) = dim(V₁) + dim(V₂) − dim(V₁ ∩ V₂) ≤ 6 ⇒ dim(V₁ ∩ V₂) ≥ 4 + 4 − 6 = 2.'
        },
        {
          id: '2013-CS-Q2', year: 2013, paper: 'CS', qno: 'Q.2', sectionId: 'eng-math', subtopic: 'Probability and Statistics', type: 'MCQ', marks: 1,
          question: 'Suppose p is the number of cars per minute passing through a certain road junction between 5 PM and 6 PM, and p has a Poisson distribution with mean 3. What is the probability of observing fewer than 3 cars during any given minute in this interval?',
          options: [{ key: 'A', text: '8 / (2e³)' }, { key: 'B', text: '9 / (2e³)' }, { key: 'C', text: '17 / (2e³)' }, { key: 'D', text: '26 / (2e³)' }],
          answer: 'C',
          explanation: 'P(X < 3) = e⁻³(3⁰/0! + 3¹/1! + 3²/2!) = e⁻³(1 + 3 + 4.5) = 17 / (2e³).'
        },
        {
          id: '2012-CS-Q17', year: 2012, paper: 'CS', qno: 'Q.17', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'MCQ', marks: 1,
          question: 'Let G be a simple undirected planar graph on 10 vertices with 15 edges. If G is a connected graph, then the number of bounded faces in any embedding of G on the plane is equal to:',
          options: [{ key: 'A', text: '3' }, { key: 'B', text: '4' }, { key: 'C', text: '5' }, { key: 'D', text: '6' }],
          answer: 'D',
          explanation: 'Total faces F = E − V + 2 = 15 − 10 + 2 = 7. Excluding the 1 unbounded outer face leaves 6 bounded faces.'
        },
        {
          id: '2011-CS-Q3', year: 2011, paper: 'CS', qno: 'Q.3', sectionId: 'eng-math', subtopic: 'Probability and Statistics', type: 'MCQ', marks: 1,
          question: 'If two fair coins are flipped and at least one of the outcomes is known to be a head, what is the probability that both outcomes are heads?',
          options: [{ key: 'A', text: '1/3' }, { key: 'B', text: '1/4' }, { key: 'C', text: '1/2' }, { key: 'D', text: '2/3' }],
          answer: 'A',
          explanation: 'Given at least one head, the sample space reduces to {HH, HT, TH}. Only 1 of the 3 outcomes is HH ⇒ probability = 1/3.'
        },
        {
          id: '2011-CS-Q40', year: 2011, paper: 'CS', qno: 'Q.40', sectionId: 'eng-math', subtopic: 'Linear Algebra', type: 'MCQ', marks: 2,
          question: 'Consider the upper-triangular matrix [[1, 2, 3], [0, 4, 7], [0, 0, 3]]. Which one of the following options provides the CORRECT values of the eigenvalues of the matrix?',
          options: [{ key: 'A', text: '1, 4, 3' }, { key: 'B', text: '3, 7, 3' }, { key: 'C', text: '7, 3, 2' }, { key: 'D', text: '1, 2, 3' }],
          answer: 'A',
          explanation: 'The eigenvalues of any triangular matrix are simply its main diagonal entries: 1, 4, and 3.'
        },
        {
          id: '2010-CS-Q3', year: 2010, paper: 'CS', qno: 'Q.3', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'MCQ', marks: 1,
          question: 'What is the possible number of reflexive relations on a set of 5 elements?',
          options: [{ key: 'A', text: '2¹⁰' }, { key: 'B', text: '2¹⁵' }, { key: 'C', text: '2²⁰' }, { key: 'D', text: '2²⁵' }],
          answer: 'C',
          explanation: 'All 5 diagonal pairs (x, x) are forced to be present; the remaining 5² − 5 = 20 off-diagonal pairs can each be independently included or excluded ⇒ 2²⁰.'
        },
        {
          id: '2010-CS-Q29', year: 2010, paper: 'CS', qno: 'Q.29', sectionId: 'eng-math', subtopic: 'Linear Algebra', type: 'MCQ', marks: 2,
          question: 'Consider the matrix A = [[2, 3], [x, y]]. If the eigenvalues of A are 4 and 8, then:',
          options: [{ key: 'A', text: 'x = 4, y = 10' }, { key: 'B', text: 'x = 5, y = 8' }, { key: 'C', text: 'x = −3, y = 9' }, { key: 'D', text: 'x = −4, y = 10' }],
          answer: 'D',
          explanation: 'Trace = 2 + y = 4 + 8 = 12 ⇒ y = 10. Determinant = 2y − 3x = 4 × 8 = 32 ⇒ 20 − 3x = 32 ⇒ x = −4.'
        },
        {
          id: '2009-CS-Q1', year: 2009, paper: 'CS', qno: 'Q.1', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'MCQ', marks: 1,
          question: 'Which one of the following is NOT necessarily a property of a Group?',
          options: [{ key: 'A', text: 'Commutativity' }, { key: 'B', text: 'Associativity' }, { key: 'C', text: 'Existence of inverse for every element' }, { key: 'D', text: 'Existence of identity' }],
          answer: 'A',
          explanation: 'A group requires closure, associativity, identity, and inverses. Commutativity is only required for Abelian groups.'
        },
        {
          id: '2009-CS-Q2', year: 2009, paper: 'CS', qno: 'Q.2', sectionId: 'eng-math', subtopic: 'Discrete Mathematics', type: 'MCQ', marks: 1,
          question: 'What is the chromatic number of an n-vertex simple connected graph which does not contain any odd length cycle? Assume n ≥ 2.',
          options: [{ key: 'A', text: '2' }, { key: 'B', text: '3' }, { key: 'C', text: 'n − 1' }, { key: 'D', text: 'n' }],
          answer: 'A',
          explanation: 'A graph has no odd-length cycles if and only if it is bipartite. Since it is connected with n ≥ 2 (at least one edge), its chromatic number is exactly 2.'
        }
];
