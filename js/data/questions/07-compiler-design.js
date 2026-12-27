'use strict';

const COMPILER_DESIGN_QUESTIONS = [
        {
          id: '2026-CS1-Q27', year: 2026, paper: 'CS1', qno: 'Q.27', sectionId: 'compiler', subtopic: 'Lexical Analysis & Compiler Phases', type: 'MSQ', marks: 1,
          question: 'Consider the following C statements. Which of the following options is/are correct?',
          code: `/* Statement S1 */  char *str1 = "Hello;
/* Statement S2 */  char *str2 = "Hello;";
/* Statement S3 */  int  *str3 = "Hello";`,
          options: [
            { key: 'A', text: 'S1 and S2 have syntactic errors' },
            { key: 'B', text: 'S2 has a lexical error and S3 has a syntactic error' },
            { key: 'C', text: 'S1 has a lexical error and S3 has a semantic error' },
            { key: 'D', text: 'S1 has a syntactic error and S3 has a semantic error' }
          ],
          answer: ['C'],
          explanation: 'S1 has an unterminated string literal (lexical error); S3 assigns char* to int* (semantic type error).'
        },
        {
          id: '2026-CS2-Q35', year: 2026, paper: 'CS2', qno: 'Q.35', sectionId: 'compiler', subtopic: 'Lexical Analysis & Compiler Phases', type: 'NAT', marks: 1,
          question: 'A lexical analyzer uses: letter → [A-Za-z], digit → [0-9], id → letter(letter|digit)*, number → digit+, ws → (blank|tab|newline)+.\nFor the input string:\n  x1 23mm 78 y 7z zz5 14A 8H AaYcD\nthe number of tokens (excluding ws) produced is ________. (Answer in integer)',
          answer: '13', natRange: [13, 13],
          explanation: 'Tokens: x1, 23, mm, 78, y, 7, z, zz5, 14, A, 8, H, AaYcD ⇒ 13 tokens.'
        },
        {
          id: '2025-CS1-Q12', year: 2025, paper: 'CS1', qno: 'Q.12', sectionId: 'compiler', subtopic: 'Lexical Analysis & Compiler Phases', type: 'MCQ', marks: 1,
          question: 'Which ONE of the following statements is FALSE regarding the symbol table?',
          options: [
            { key: 'A', text: 'Symbol table is responsible for keeping track of the scope of variables.' },
            { key: 'B', text: 'Symbol table can be implemented using a binary search tree.' },
            { key: 'C', text: 'Symbol table is not required after the parsing phase.' },
            { key: 'D', text: 'Symbol table is created during the lexical analysis phase.' }
          ],
          answer: 'C',
          explanation: 'The symbol table is needed throughout semantic analysis, IR generation, optimization, and code generation.'
        },
        {
          id: '2025-CS1-Q46', year: 2025, paper: 'CS1', qno: 'Q.46', sectionId: 'compiler', subtopic: 'Parsing (LL / LR / SLR)', type: 'MSQ', marks: 2,
          question: 'Which of the following statement(s) is/are TRUE while computing FIRST and FOLLOW during top-down parsing by a compiler?',
          options: [
            { key: 'A', text: 'For a production A → ε, ε will be added to FIRST(A).' },
            { key: 'B', text: 'If there is any input right end marker, it will be added to FIRST(S), where S is the start symbol.' },
            { key: 'C', text: 'For a production A → ε, ε will be added to FOLLOW(A).' },
            { key: 'D', text: 'If there is any input right end marker, it will be added to FOLLOW(S), where S is the start symbol.' }
          ],
          answer: ['A', 'D'],
          explanation: 'ε is added only to FIRST sets, while end-marker $ is placed in FOLLOW(S).'
        },
        {
          id: '2025-CS1-Q52', year: 2025, paper: 'CS1', qno: 'Q.52', sectionId: 'compiler', subtopic: 'IR, Basic Blocks & Data Flow Analysis', type: 'NAT', marks: 2,
          question: 'Refer to the given 3-address code sequence. This code sequence is split into basic blocks. The number of basic blocks is ________. (Answer in integer)',
          code: `1001: i = 1
1002: j = 1
1003: t1 = 10 * i
1004: t2 = t1 + j
1005: t3 = 8 * t2
1006: t4 = t3 - 88
1007: a[t4] = 0.0
1008: j = j + 1
1009: if j <= 10 goto 1003
1010: i = i + 1
1011: if i <= 10 goto 1002
1012: i = 1
1013: t5 = i - 1
1014: t6 = 88 * t5
1015: a[t6] = 1.0
1016: i = i + 1
1017: if i <= 10 goto 1013`,
          answer: '6', natRange: [6, 6],
          explanation: 'Leaders are lines 1001, 1002, 1003, 1010, 1012, and 1013 ⇒ 6 basic blocks.'
        },
        {
          id: '2024-CS1-Q26', year: 2024, paper: 'CS1', qno: 'Q.26', sectionId: 'compiler', subtopic: 'Parsing (LL / LR / SLR)', type: 'MSQ', marks: 1,
          question: 'Which of the following is/are Bottom-Up Parser(s)?',
          options: [{ key: 'A', text: 'Shift-reduce Parser' }, { key: 'B', text: 'Predictive Parser' }, { key: 'C', text: 'LL(1) Parser' }, { key: 'D', text: 'LR Parser' }],
          answer: ['A', 'D'],
          explanation: 'Shift-reduce and LR parsers are bottom-up; Predictive and LL(1) are top-down.'
        },
        {
          id: '2023-CS-Q60', year: 2023, paper: 'CS', qno: 'Q.60', sectionId: 'compiler', subtopic: 'Syntax-Directed Translation', type: 'NAT', marks: 2,
          question: 'Consider the syntax-directed translation given below, where 0.val = 0 and 1.val = 1. The value computed for input string 10#011 (rounded off to three decimal places) is ________.',
          code: `N → I # F      { N.val = I.val + F.val }
I → I₁ B       { I.val = (2 * I₁.val) + B.val }
I → B          { I.val = B.val }
F → B F₁       { F.val = (1/2) * (B.val + F₁.val) }
F → B          { F.val = (1/2) * B.val }
B → 0          { B.val = 0.val }
B → 1          { B.val = 1.val }`,
          answer: '2.375', natRange: [2.375, 2.375],
          explanation: 'I("10") = 2 and F("011") = 0/2 + 1/4 + 1/8 = 0.375 ⇒ N.val = 2.375.'
        },
        {
          id: '2021-CS1-Q50', year: 2021, paper: 'CS1', qno: 'Q.50', sectionId: 'compiler', subtopic: 'IR, Basic Blocks & Data Flow Analysis', type: 'NAT', marks: 2,
          question: 'Consider the following C code segment. In a compiler, this code segment is represented internally as a directed acyclic graph (DAG). The number of nodes in the DAG is ________.',
          code: `a = b + c;
e = a + 1;
d = b + c;
f = d + 1;
g = e + f;`,
          answer: '6', natRange: [6, 6],
          explanation: 'Leaves (b, c, 1) + 3 shared operator nodes (+[a,d], +[e,f], +[g]) = 6 nodes.'
        },
        {
          id: '2017-CS1-Q17', year: 2017, paper: 'CS1', qno: 'Q.17', sectionId: 'compiler', subtopic: 'Parsing (LL / LR / SLR)', type: 'MCQ', marks: 1,
          question: 'Consider the following grammar:\n  P → xQRS\n  Q → yz | z\n  R → w | ε\n  S → y\nWhat is FOLLOW(Q)?',
          options: [{ key: 'A', text: '{R}' }, { key: 'B', text: '{w}' }, { key: 'C', text: '{w, y}' }, { key: 'D', text: '{w, $}' }],
          answer: 'C',
          explanation: 'FOLLOW(Q) contains FIRST(R) − {ε} = {w}, and since R ⇒* ε, it also includes FIRST(S) = {y} ⇒ {w, y}.'
        },
        {
          id: '2016-CS1-Q19', year: 2016, paper: 'CS1', qno: 'Q.19', sectionId: 'compiler', subtopic: 'IR, Basic Blocks & Data Flow Analysis', type: 'NAT', marks: 1,
          question: 'Consider the following code segment. The minimum number of total variables required to convert the code segment to static single assignment (SSA) form is ________.',
          code: `x = u - t;
y = x * v;
x = y + w;
y = t - z;
y = x * y;`,
          answer: '10', natRange: [10, 10],
          explanation: '5 input variables (u, t, v, w, z) + 5 unique LHS assignments (x1, y1, x2, y2, y3) = 10 total variables.'
        },
        {
          id: '2015-CS1-Q47', year: 2015, paper: 'CS1', qno: 'Q.47', sectionId: 'compiler', subtopic: 'IR, Basic Blocks & Data Flow Analysis', type: 'NAT', marks: 2,
          question: 'The least number of temporary variables required to create a three-address code in static single assignment form for the expression q + r/3 + s − t*5 + u*v/w is ________.',
          answer: '8', natRange: [8, 8],
          explanation: 'There are 8 distinct binary operations (/, +, +, *, −, *, /, +) and SSA forbids reusing any temporary, requiring 8 temporaries.'
        },
        {
          id: '2014-CS1-Q17', year: 2014, paper: 'CS1', qno: 'Q.17', sectionId: 'compiler', subtopic: 'IR, Basic Blocks & Data Flow Analysis', type: 'MCQ', marks: 1,
          question: 'Which one of the following is FALSE?',
          options: [
            { key: 'A', text: 'A basic block is a sequence of instructions where control enters the sequence at the beginning and exits at the end.' },
            { key: 'B', text: 'Available expression analysis can be used for common subexpression elimination.' },
            { key: 'C', text: 'Live variable analysis can be used for dead code elimination.' },
            { key: 'D', text: 'x = 4 * 5 ⇒ x = 20 is an example of common subexpression elimination.' }
          ],
          answer: 'D',
          explanation: 'Evaluating 4 * 5 at compile time to 20 is constant folding, not common subexpression elimination.'
        },
        {
          id: '2013-CS-Q9', year: 2013, paper: 'CS', qno: 'Q.9', sectionId: 'compiler', subtopic: 'Parsing (LL / LR / SLR)', type: 'MCQ', marks: 1,
          question: 'What is the maximum number of reduce moves that can be taken by a bottom-up parser for a grammar with no epsilon- and unit-production (i.e., of type A → ε and A → a) to parse a string with n tokens?',
          options: [{ key: 'A', text: 'n/2' }, { key: 'B', text: 'n − 1' }, { key: 'C', text: '2n − 1' }, { key: 'D', text: '2ⁿ' }],
          answer: 'B',
          explanation: 'Every production RHS has length ≥ 2, reducing the stack/sentential form length by at least 1 per reduce step. Going from n tokens to 1 start symbol takes at most n − 1 reductions.'
        },
        {
          id: '2012-CS-Q52', year: 2012, paper: 'CS', qno: 'Q.52', sectionId: 'compiler', subtopic: 'Parsing (LL / LR / SLR)', type: 'MCQ', marks: 2,
          question: 'For the grammar:\n  S → aAbB | bAaB | ε\n  A → S\n  B → S\nThe FIRST and FOLLOW sets for the non-terminals A and B are:',
          options: [
            { key: 'A', text: 'FIRST(A) = FIRST(B) = {a, b, ε}; FOLLOW(A) = {a, b}; FOLLOW(B) = {a, b, $}' },
            { key: 'B', text: 'FIRST(A) = {a, b, $}; FIRST(B) = {a, b, ε}; FOLLOW(A) = {a, b}; FOLLOW(B) = {$}' },
            { key: 'C', text: 'FIRST(A) = FIRST(B) = {a, b, ε}; FOLLOW(A) = {a, b}; FOLLOW(B) = ∅' },
            { key: 'D', text: 'FIRST(A) = FIRST(B) = {a, b}; FOLLOW(A) = {a, b}; FOLLOW(B) = {a, b}' }
          ],
          answer: 'A',
          explanation: 'FIRST(S) = {a, b, ε} = FIRST(A) = FIRST(B). A is followed by b or a ⇒ FOLLOW(A) = {a, b}. B appears at the end of S ⇒ FOLLOW(B) = FOLLOW(S) = {a, b, $}.'
        },
        {
          id: '2011-CS-Q19', year: 2011, paper: 'CS', qno: 'Q.19', sectionId: 'compiler', subtopic: 'Lexical Analysis & Compiler Phases', type: 'MCQ', marks: 1,
          question: 'The lexical analysis for a modern computer language such as Java needs the power of which one of the following machine models in a necessary and sufficient sense?',
          options: [
            { key: 'A', text: 'Finite state automata' },
            { key: 'B', text: 'Deterministic pushdown automata' },
            { key: 'C', text: 'Non-deterministic pushdown automata' },
            { key: 'D', text: 'Turing machine' }
          ],
          answer: 'A',
          explanation: 'Lexical tokens are specified by regular expressions, for which finite state automata are necessary and sufficient.'
        },
        {
          id: '2010-CS-Q13', year: 2010, paper: 'CS', qno: 'Q.13', sectionId: 'compiler', subtopic: 'Lexical Analysis & Compiler Phases', type: 'MCQ', marks: 1,
          question: 'Which data structure in a compiler is used for managing information about variables and their attributes?',
          options: [{ key: 'A', text: 'Abstract syntax tree' }, { key: 'B', text: 'Symbol table' }, { key: 'C', text: 'Semantic stack' }, { key: 'D', text: 'Parse table' }],
          answer: 'B',
          explanation: 'The symbol table records identifiers along with their types, scopes, storage offsets, and other attributes.'
        },
        {
          id: '2009-CS-Q17', year: 2009, paper: 'CS', qno: 'Q.17', sectionId: 'compiler', subtopic: 'Lexical Analysis & Compiler Phases', type: 'MCQ', marks: 1,
          question: 'Match all items in Group 1 with correct options from Group 2:',
          table: {
            headers: ['Group 1', 'Group 2'],
            rows: [['P. Regular expression', '1. Syntax analysis'], ['Q. Pushdown automata', '2. Code generation'], ['R. Dataflow analysis', '3. Lexical analysis'], ['S. Register allocation', '4. Code optimization']]
          },
          options: [
            { key: 'A', text: 'P-4, Q-1, R-2, S-3' },
            { key: 'B', text: 'P-3, Q-1, R-4, S-2' },
            { key: 'C', text: 'P-3, Q-4, R-1, S-2' },
            { key: 'D', text: 'P-2, Q-1, R-4, S-3' }
          ],
          answer: 'B',
          explanation: 'RE → Lexical analysis (3), PDA → Syntax analysis (1), Dataflow analysis → Code optimization (4), Register allocation → Code generation (2).'
        }
];
