'use strict';

const ALGORITHMS_QUESTIONS = [
        {
          id: '2026-CS1-Q17', year: 2026, paper: 'CS1', qno: 'Q.17', sectionId: 'algorithms', subtopic: 'Asymptotic Complexity & Recurrences', type: 'MCQ', marks: 1,
          question: 'Consider the following recurrence relations for all n > 1:\n  T₁(n) = 4·T₁(n/2) + T₂(n)\n  T₂(n) = 5·T₂(n/4) + Θ(log₂ n)\nAssume T₁(n) = 1 and T₂(n) = 1 for all n ≤ 1. Which one of the following options is correct?',
          options: [
            { key: 'A', text: 'T₁(n) = Θ(n²)' },
            { key: 'B', text: 'T₁(n) = Θ(n² log₂ n)' },
            { key: 'C', text: 'T₁(n) = Θ(n^(log₄ 5))' },
            { key: 'D', text: 'T₁(n) = Θ(n^(log₄ 5) log₂ n)' }
          ],
          answer: 'A',
          explanation: 'T₂(n) = Θ(n^(log₄ 5)) ≈ Θ(n^1.16). For T₁(n), n^(log₂ 4) = n² polynomially dominates T₂(n) ⇒ T₁(n) = Θ(n²).'
        },
        {
          id: '2026-CS1-Q49', year: 2026, paper: 'CS1', qno: 'Q.49', sectionId: 'algorithms', subtopic: 'Graph Traversals, MST & Shortest Paths', type: 'MSQ', marks: 2,
          question: 'Let G(V, E) be a simple, undirected, edge-weighted graph with unique edge weights. Which of the following statements about the minimum spanning trees (MST) of G is/are true?',
          options: [
            { key: 'A', text: 'In every cycle C of G, the edge with the largest weight in C is not in any MST.' },
            { key: 'B', text: 'In every cycle C of G, the edge with the smallest weight in C is in every MST.' },
            { key: 'C', text: 'For every vertex v ∈ V, the edge with the largest weight incident on v is not in any MST.' },
            { key: 'D', text: 'For every vertex v ∈ V, the edge with the smallest weight incident on v is in every MST.' }
          ],
          answer: ['A', 'D'],
          explanation: '(A) holds by the Cycle Property and (D) by the Cut Property on ({v}, V\\{v}).'
        },
        {
          id: '2026-CS1-Q50', year: 2026, paper: 'CS1', qno: 'Q.50', sectionId: 'algorithms', subtopic: 'Graph Traversals, MST & Shortest Paths', type: 'MSQ', marks: 2,
          question: 'Consider standard Depth-First Search (DFS) on a directed acyclic graph (DAG) G(V, E), where d[v] and f[v] denote discovery and finishing times. For a directed edge (u, v) ∈ E, which of the following will NEVER be correct?',
          options: [
            { key: 'A', text: 'd[u] < d[v] < f[v] < f[u]' },
            { key: 'B', text: 'd[v] < d[u] < f[u] < f[v]' },
            { key: 'C', text: 'd[v] < f[v] < d[u] < f[u]' },
            { key: 'D', text: 'd[u] < d[v] < f[u] < f[v]' }
          ],
          answer: ['B', 'D'],
          explanation: '(B) represents a back edge (impossible in a DAG) and (D) violates the DFS Parenthesis Theorem.'
        },
        {
          id: '2026-CS2-Q30', year: 2026, paper: 'CS2', qno: 'Q.30', sectionId: 'algorithms', subtopic: 'Searching, Sorting & Hashing', type: 'NAT', marks: 1,
          question: 'The keys 5, 28, 19, 15, 26, 33, 12, 17, 10 are inserted into a hash table using h(k) = k mod 9 with chaining. After all keys are inserted, the length of the longest chain is ________. (Answer in integer)',
          answer: '3', natRange: [3, 3],
          explanation: 'Bucket 1 receives {28, 19, 10} (length 3), which is the longest chain.'
        },
        {
          id: '2025-CS1-Q65', year: 2025, paper: 'CS1', qno: 'Q.65', sectionId: 'algorithms', subtopic: 'Searching, Sorting & Hashing', type: 'NAT', marks: 2,
          question: 'In a double hashing scheme with table size m = 11, h₁(k) = k mod 11 and h₂(k) = 1 + (k mod 7). Probe i inspects [h₁(k) + i·h₂(k)] mod 11. Keys 63, 50, 25, 79, 67, 24 are inserted in order. The slot at which key 24 gets stored is ________. (Answer in integer)',
          answer: '10', natRange: [10, 10],
          explanation: 'Slots taken: 63→8, 50→6, 25→3, 79→2, 67→1. For 24: h₁=2 (taken), h₂=4 ⇒ probe 1: 6 (taken), probe 2: 10 (empty).'
        },
        {
          id: '2024-CS1-Q42', year: 2024, paper: 'CS1', qno: 'Q.42', sectionId: 'algorithms', subtopic: 'Asymptotic Complexity & Recurrences', type: 'MCQ', marks: 2,
          question: 'Consider the recurrence relation T(n) = √n · T(√n) + n for n > 1, and T(1) = 1. Which one of the following options is CORRECT?',
          options: [{ key: 'A', text: 'T(n) = Θ(n log log n)' }, { key: 'B', text: 'T(n) = Θ(n log n)' }, { key: 'C', text: 'T(n) = Θ(n² log n)' }, { key: 'D', text: 'T(n) = Θ(n² log log n)' }],
          answer: 'A',
          explanation: 'Setting S(n) = T(n)/n gives S(n) = S(√n) + 1 = Θ(log log n) ⇒ T(n) = Θ(n log log n).'
        },
        {
          id: '2021-CS1-Q40', year: 2021, paper: 'CS1', qno: 'Q.40', sectionId: 'algorithms', subtopic: 'Greedy, DP & Divide-and-Conquer', type: 'MSQ', marks: 2,
          question: 'Define Rₙ to be the maximum revenue from cutting a rod of length n meters into integer lengths. Given prices p[1]=1, p[2]=5, p[3]=8, p[4]=9, p[5]=10, p[6]=17, p[7]=18, which statement(s) is/are correct about R₇?',
          options: [
            { key: 'A', text: 'R₇ = 18' },
            { key: 'B', text: 'R₇ = 19' },
            { key: 'C', text: 'R₇ is achieved by three different solutions.' },
            { key: 'D', text: 'R₇ cannot be achieved by a solution consisting of three pieces.' }
          ],
          answer: ['A', 'C'],
          explanation: 'R₇ = 18 is achieved by {7}, {6,1}, and {3,2,2} (3 pieces).'
        },
        {
          id: '2020-CS-Q49', year: 2020, paper: 'CS', qno: 'Q.49', sectionId: 'algorithms', subtopic: 'Graph Traversals, MST & Shortest Paths', type: 'NAT', marks: 2,
          question: 'Consider a graph G = (V, E), where V = {v₁, v₂, ..., v₁₀₀}, E = {(vᵢ, vⱼ) | 1 ≤ i < j ≤ 100}, and weight of edge (vᵢ, vⱼ) is |i − j|. The weight of a minimum spanning tree of G is ________.',
          answer: '99', natRange: [99, 99],
          explanation: 'The path v₁−v₂−...−v₁₀₀ uses 99 edges each of minimum possible weight 1 ⇒ MST weight = 99.'
        },
        {
          id: '2017-CS2-Q50', year: 2017, paper: 'CS2', qno: 'Q.50', sectionId: 'algorithms', subtopic: 'Greedy, DP & Divide-and-Conquer', type: 'NAT', marks: 2,
          question: 'A message is made up entirely of characters from X = {P, Q, R, S, T} with probabilities P: 0.22, Q: 0.34, R: 0.17, S: 0.19, T: 0.08. If a message of 100 characters over X is encoded using Huffman coding, then the expected length of the encoded message in bits is ________.',
          answer: '225', natRange: [225, 225],
          explanation: 'Huffman merges: (0.08+0.17=0.25), (0.19+0.22=0.41), (0.25+0.34=0.59), (0.41+0.59=1.00). Code lengths: Q,P,S=2 bits; R,T=3 bits. Expected bits/char = 2(0.75) + 3(0.25) = 2.25 ⇒ 225 bits for 100 chars.'
        },
        {
          id: '2016-CS2-Q38', year: 2016, paper: 'CS2', qno: 'Q.38', sectionId: 'algorithms', subtopic: 'Greedy, DP & Divide-and-Conquer', type: 'NAT', marks: 2,
          question: 'Let A₁, A₂, A₃, and A₄ be four matrices of dimensions 10 × 5, 5 × 20, 20 × 10, and 10 × 5, respectively. The minimum number of scalar multiplications required to find the product A₁A₂A₃A₄ using the basic matrix multiplication method is ________.',
          answer: '1500', natRange: [1500, 1500],
          explanation: 'Optimal parenthesization A₁((A₂A₃)A₄): 5·20·10 (1000) + 5·10·5 (250) + 10·5·5 (250) = 1500.'
        },
        {
          id: '2015-CS3-Q55', year: 2015, paper: 'CS3', qno: 'Q.55', sectionId: 'algorithms', subtopic: 'Graph Traversals, MST & Shortest Paths', type: 'NAT', marks: 2,
          question: 'Let G be a connected undirected graph of 100 vertices and 300 edges. The weight of a minimum spanning tree of G is 500. When the weight of each edge of G is increased by five, the weight of a minimum spanning tree becomes ________.',
          answer: '995', natRange: [995, 995],
          explanation: 'Adding a constant to every edge preserves the MST, which has |V| − 1 = 99 edges. New weight = 500 + 99 × 5 = 995.'
        },
        {
          id: '2014-CS1-Q39', year: 2014, paper: 'CS1', qno: 'Q.39', sectionId: 'algorithms', subtopic: 'Greedy, DP & Divide-and-Conquer', type: 'NAT', marks: 2,
          question: 'The minimum number of comparisons required to find the minimum and the maximum of 100 numbers is ________.',
          answer: '148', natRange: [147.1, 148.1],
          explanation: 'Pairwise tournament method requires ⌈3n/2⌉ − 2 comparisons. For n = 100: 150 − 2 = 148.'
        },
        {
          id: '2013-CS-Q19', year: 2013, paper: 'CS', qno: 'Q.19', sectionId: 'algorithms', subtopic: 'Graph Traversals, MST & Shortest Paths', type: 'MCQ', marks: 1,
          question: 'What is the time complexity of Bellman-Ford single-source shortest path algorithm on a complete graph of n vertices?',
          options: [{ key: 'A', text: 'Θ(n²)' }, { key: 'B', text: 'Θ(n² log n)' }, { key: 'C', text: 'Θ(n³)' }, { key: 'D', text: 'Θ(n³ log n)' }],
          answer: 'C',
          explanation: 'Bellman-Ford runs in Θ(V · E). In a complete graph, E = Θ(n²), yielding Θ(n · n²) = Θ(n³).'
        },
        {
          id: '2012-CS-Q5', year: 2012, paper: 'CS', qno: 'Q.5', sectionId: 'algorithms', subtopic: 'Searching, Sorting & Hashing', type: 'MCQ', marks: 1,
          question: 'The worst case running time to search for an element in a balanced binary search tree with n·2ⁿ elements is:',
          options: [{ key: 'A', text: 'Θ(n log n)' }, { key: 'B', text: 'Θ(n·2ⁿ)' }, { key: 'C', text: 'Θ(n)' }, { key: 'D', text: 'Θ(log n)' }],
          answer: 'C',
          explanation: 'Height of a balanced BST with N = n·2ⁿ elements is Θ(log(n·2ⁿ)) = Θ(n + log n) = Θ(n).'
        },
        {
          id: '2011-CS-Q38', year: 2011, paper: 'CS', qno: 'Q.38', sectionId: 'algorithms', subtopic: 'Greedy, DP & Divide-and-Conquer', type: 'MCQ', marks: 2,
          question: 'Four matrices M₁, M₂, M₃ and M₄ of dimensions p×q, q×r, r×s and s×t respectively are multiplied. If p = 10, q = 100, r = 20, s = 5, and t = 80, then the minimum number of scalar multiplications needed is:',
          options: [{ key: 'A', text: '248000' }, { key: 'B', text: '44000' }, { key: 'C', text: '19000' }, { key: 'D', text: '25000' }],
          answer: 'C',
          explanation: 'Multiplying as ((M₁(M₂M₃))M₄): 100·20·5 (10000) + 10·100·5 (5000) + 10·5·80 (4000) = 19000.'
        },
        {
          id: '2010-CS-Q12', year: 2010, paper: 'CS', qno: 'Q.12', sectionId: 'algorithms', subtopic: 'Asymptotic Complexity & Recurrences', type: 'MCQ', marks: 1,
          question: 'Two alternative packages A and B are available for processing a database having 10^k records. Package A requires 0.0001 n² time units and package B requires 10 n log₁₀ n time units to process n records. What is the smallest value of k for which package B will be preferred over A?',
          options: [{ key: 'A', text: '12' }, { key: 'B', text: '10' }, { key: 'C', text: '6' }, { key: 'D', text: '5' }],
          answer: 'C',
          explanation: 'Need 10·n·log₁₀ n < 10⁻⁴·n² ⇒ 10k < 10^(k−4) ⇒ 10⁵·k < 10^k. For k = 5: 5×10⁵ > 10⁵; for k = 6: 6×10⁵ < 10⁶.'
        },
        {
          id: '2009-CS-Q39', year: 2009, paper: 'CS', qno: 'Q.39', sectionId: 'algorithms', subtopic: 'Asymptotic Complexity & Recurrences', type: 'MCQ', marks: 2,
          question: 'In quicksort, for sorting n elements, the (n/4)-th smallest element is selected as pivot using an O(n) time algorithm. What is the worst-case time complexity of the quicksort?',
          options: [{ key: 'A', text: 'Θ(n)' }, { key: 'B', text: 'Θ(n log n)' }, { key: 'C', text: 'Θ(n²)' }, { key: 'D', text: 'Θ(n² log n)' }],
          answer: 'B',
          explanation: 'The recurrence T(n) = T(n/4) + T(3n/4) + Θ(n) has constant proportional split, solving to Θ(n log n).'
        }
];
