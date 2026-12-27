'use strict';

const DATABASES_QUESTIONS = [
        {
          id: '2026-CS1-Q30', year: 2026, paper: 'CS1', qno: 'Q.30', sectionId: 'dbms', subtopic: 'Functional Dependencies & Normalization', type: 'MSQ', marks: 1,
          question: 'Let P, Q, R and S be attributes of a relation, and X → Y indicate a functional dependency where X, Y ⊆ {P, Q, R, S}. Which of the following options is/are always true?',
          options: [
            { key: 'A', text: 'If ({P, Q} → {R} and {P} → {R}), then {Q} → {R}' },
            { key: 'B', text: 'If {P, Q} → {R}, then ({P} → {R} or {Q} → {R})' },
            { key: 'C', text: 'If ({P} → {R} and {Q} → {S}), then {P, Q} → {R, S}' },
            { key: 'D', text: 'If {P} → {R}, then {P, Q} → {R}' }
          ],
          answer: ['C', 'D'],
          explanation: '(C) is valid by Composition and (D) by Augmentation.'
        },
        {
          id: '2026-CS1-Q31', year: 2026, paper: 'CS1', qno: 'Q.31', sectionId: 'dbms', subtopic: 'Functional Dependencies & Normalization', type: 'MSQ', marks: 1,
          question: 'In the context of relational database normalization, which of the following statements is/are true?',
          options: [
            { key: 'A', text: 'It is always possible to obtain a dependency-preserving 3NF decomposition of a relation' },
            { key: 'B', text: 'It is always possible to obtain a dependency-preserving 1NF decomposition of a relation' },
            { key: 'C', text: 'It is not always possible to obtain a dependency-preserving BCNF decomposition of a relation' },
            { key: 'D', text: 'It is not always possible to obtain a dependency-preserving 2NF decomposition of a relation' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '1NF, 2NF, and 3NF always admit lossless, dependency-preserving decompositions; BCNF does not always preserve dependencies.'
        },
        {
          id: '2026-CS1-Q65', year: 2026, paper: 'CS1', qno: 'Q.65', sectionId: 'dbms', subtopic: 'Functional Dependencies & Normalization', type: 'NAT', marks: 2,
          question: 'Consider a relation R(A, B, C, D). If {A, B} and {A, C} are the only two candidate keys of R, then the number of superkeys of R is ________. (Answer in integer)',
          answer: '6', natRange: [6, 6],
          explanation: 'Superkeys with {A,B}: 4; with {A,C}: 4; with {A,B,C}: 2. By Inclusion-Exclusion: 4 + 4 − 2 = 6.'
        },
        {
          id: '2026-CS2-Q15', year: 2026, paper: 'CS2', qno: 'Q.15', sectionId: 'dbms', subtopic: 'ER-Model & Relational Model', type: 'MCQ', marks: 1,
          question: 'In the context of DBMS, match Set T with Set S:',
          table: {
            headers: ['Set T (Schema Level)', 'Set S (DBMS Concept)'],
            rows: [['I. Logical schema', 'L. Views'], ['II. Physical schema', 'M. File organization and indexes'], ['III. External schema', 'N. Relations']]
          },
          options: [
            { key: 'A', text: 'I-L, II-M, III-N' },
            { key: 'B', text: 'I-M, II-L, III-N' },
            { key: 'C', text: 'I-N, II-M, III-L' },
            { key: 'D', text: 'I-N, II-L, III-M' }
          ],
          answer: 'C',
          explanation: 'Logical → Relations (N), Physical → File organization & indexes (M), External → Views (L).'
        },
        {
          id: '2025-CS1-Q55', year: 2025, paper: 'CS1', qno: 'Q.55', sectionId: 'dbms', subtopic: 'Relational Algebra, Tuple Calculus & SQL', type: 'NAT', marks: 2,
          question: 'Consider tables player(pid, pname, age), coach(cid, cname), team(tid, tname, city, cid), and members(pid, tid) with instances:\n• player: (1, Jasprit, 31), (2, Atharva, 24), (3, Ishan, 26), (4, Axar, 30)\n• coach: (101, Ricky), (102, Mark), (103, Trevor)\n• team: (10, MI, Mumbai, 102), (20, DC, Delhi, 101), (30, PK, Mohali, 103)\n• members: (1, 10), (2, 30), (3, 10), (4, 20)\nThe value returned by the given SQL query is ________. (Answer in integer)',
          code: `SELECT MIN(P.age)
FROM player P
WHERE P.pid IN (
    SELECT M.pid
    FROM team T, coach C, members M
    WHERE C.cname = 'Mark'
      AND T.cid = C.cid
      AND M.tid = T.tid
);`,
          answer: '26', natRange: [26, 26],
          explanation: 'Mark (cid=102) coaches MI (tid=10) whose players are pid 1 (age 31) and pid 3 (age 26) ⇒ MIN(age) = 26.'
        },
        {
          id: '2024-CS1-Q21', year: 2024, paper: 'CS1', qno: 'Q.21', sectionId: 'dbms', subtopic: 'Indexing (B and B+ Trees)', type: 'MCQ', marks: 1,
          question: 'In a B+ tree, the requirement of at least half-full (50%) node occupancy is relaxed for which one of the following cases?',
          options: [{ key: 'A', text: 'Only the root node' }, { key: 'B', text: 'All leaf nodes' }, { key: 'C', text: 'All internal nodes' }, { key: 'D', text: 'Only the leftmost leaf node' }],
          answer: 'A',
          explanation: 'Only the root node may be less than 50% full.'
        },
        {
          id: '2024-CS2-Q27', year: 2024, paper: 'CS2', qno: 'Q.27', sectionId: 'dbms', subtopic: 'Transactions & Concurrency Control', type: 'MSQ', marks: 1,
          question: 'Which of the following statements about the Two-Phase Locking (2PL) protocol is/are TRUE?',
          options: [
            { key: 'A', text: '2PL permits only serializable schedules' },
            { key: 'B', text: 'With 2PL, a transaction always locks the data item just before every operation and releases it just after the operation' },
            { key: 'C', text: 'With 2PL, once a lock is released on any data item inside a transaction, no more locks on any data item can be obtained inside that transaction' },
            { key: 'D', text: 'A deadlock is possible with 2PL' }
          ],
          answer: ['A', 'C', 'D'],
          explanation: '2PL enforces growing then shrinking phases (C), guaranteeing conflict serializability (A), though deadlock remains possible (D).'
        },
        {
          id: '2020-CS-Q54', year: 2020, paper: 'CS', qno: 'Q.54', sectionId: 'dbms', subtopic: 'Indexing (B and B+ Trees)', type: 'NAT', marks: 2,
          question: 'A database uses a B+ tree index on a disk with 4 KB block size, 12-byte search keys, and 8-byte pointers. The database has 1 million records (1 record per disk block), and initially no nodes or records are in main memory. The minimum number of disk accesses required to retrieve any record is ________.',
          answer: '4', natRange: [4, 4],
          explanation: 'Max fanout p = 205 (8p + 12(p−1) ≤ 4096). A 3-level B+ tree indexes > 1M records ⇒ 3 index accesses + 1 data block access = 4.'
        },
        {
          id: '2017-CS2-Q49', year: 2017, paper: 'CS2', qno: 'Q.49', sectionId: 'dbms', subtopic: 'Indexing (B and B+ Trees)', type: 'NAT', marks: 2,
          question: 'In a B+ tree, if the search-key value is 8 bytes long, the block size is 512 bytes and the block pointer size is 2 bytes, then the maximum order of the B+ tree is ________.',
          answer: '52', natRange: [52, 52],
          explanation: 'For order p: 2p + 8(p − 1) ≤ 512 ⇒ 10p ≤ 520 ⇒ p = 52.'
        },
        {
          id: '2016-CS1-Q23', year: 2016, paper: 'CS1', qno: 'Q.23', sectionId: 'dbms', subtopic: 'Functional Dependencies & Normalization', type: 'MCQ', marks: 1,
          question: 'A journal database schema (VOLUME, NUMBER, STARTPAGE, ENDPAGE, TITLE, YEAR, PRICE) has primary key (VOLUME, NUMBER, STARTPAGE, ENDPAGE) and functional dependency (VOLUME, NUMBER) → YEAR. It is decomposed into (VOLUME, NUMBER, STARTPAGE, ENDPAGE, TITLE, PRICE) and (VOLUME, NUMBER, YEAR). Which is the weakest normal form that the new database satisfies, but the old one does not?',
          options: [{ key: 'A', text: '1NF' }, { key: 'B', text: '2NF' }, { key: 'C', text: '3NF' }, { key: 'D', text: 'BCNF' }],
          answer: 'B',
          explanation: '(VOLUME, NUMBER) → YEAR is a partial dependency on the composite key, violating 2NF. Removing it brings the schema into 2NF (and higher); the weakest newly satisfied form is 2NF.'
        },
        {
          id: '2015-CS3-Q39', year: 2015, paper: 'CS3', qno: 'Q.39', sectionId: 'dbms', subtopic: 'Indexing (B and B+ Trees)', type: 'NAT', marks: 2,
          question: 'Consider a B+ tree in which the search key is 12 bytes long, block size is 1024 bytes, record pointer is 10 bytes long and block pointer is 8 bytes long. The maximum number of keys that can be accommodated in each non-leaf node of the tree is ________.',
          answer: '50', natRange: [50, 50],
          explanation: 'Non-leaf nodes store only block pointers and keys: 8p + 12(p − 1) ≤ 1024 ⇒ 20p ≤ 1036 ⇒ p = 51 ⇒ max keys = p − 1 = 50.'
        },
        {
          id: '2014-CS2-Q21', year: 2014, paper: 'CS2', qno: 'Q.21', sectionId: 'dbms', subtopic: 'Functional Dependencies & Normalization', type: 'NAT', marks: 1,
          question: 'The maximum number of superkeys for the relation schema R(E, F, G, H) with E as the key is ________.',
          answer: '8', natRange: [8, 8],
          explanation: 'Every subset of {E, F, G, H} containing E is a superkey ⇒ 2³ = 8 superkeys.'
        },
        {
          id: '2013-CS-Q15', year: 2013, paper: 'CS', qno: 'Q.15', sectionId: 'dbms', subtopic: 'Indexing (B and B+ Trees)', type: 'MCQ', marks: 1,
          question: 'An index is clustered, if:',
          options: [
            { key: 'A', text: 'it is on a set of fields that form a candidate key.' },
            { key: 'B', text: 'it is on a set of fields that include the primary key.' },
            { key: 'C', text: 'the data records of the file are organized in the same order as the data entries of the index.' },
            { key: 'D', text: 'the data records of the file are organized not in the same order as the data entries of the index.' }
          ],
          answer: 'C',
          explanation: 'By definition, a clustered index matches the physical ordering of the data records in the file.'
        },
        {
          id: '2012-CS-Q2', year: 2012, paper: 'CS', qno: 'Q.2', sectionId: 'dbms', subtopic: 'Functional Dependencies & Normalization', type: 'MCQ', marks: 1,
          question: 'Which of the following is TRUE?',
          options: [
            { key: 'A', text: 'Every relation in 3NF is also in BCNF' },
            { key: 'B', text: 'A relation R is in 3NF if every non-prime attribute of R is fully functionally dependent on every key of R' },
            { key: 'C', text: 'Every relation in BCNF is also in 3NF' },
            { key: 'D', text: 'No relation can be in both BCNF and 3NF' }
          ],
          answer: 'C',
          explanation: 'BCNF is strictly stronger than 3NF, so every BCNF relation is automatically in 3NF.'
        },
        {
          id: '2011-CS-Q46', year: 2011, paper: 'CS', qno: 'Q.46', sectionId: 'dbms', subtopic: 'Relational Algebra, Tuple Calculus & SQL', type: 'MCQ', marks: 2,
          question: 'Database table Loan_Records is shown below. What is the output of the following SQL query?',
          table: {
            headers: ['Borrower', 'Bank_Manager', 'Loan_Amount'],
            rows: [['Ramesh', 'Sunderajan', '10000.00'], ['Suresh', 'Ramgopal', '5000.00'], ['Mahesh', 'Sunderajan', '7000.00']]
          },
          code: `SELECT count(*)
FROM (
  (SELECT Borrower, Bank_Manager FROM Loan_Records) AS S
  NATURAL JOIN
  (SELECT Bank_Manager, Loan_Amount FROM Loan_Records) AS T
);`,
          options: [{ key: 'A', text: '3' }, { key: 'B', text: '9' }, { key: 'C', text: '5' }, { key: 'D', text: '6' }],
          answer: 'C',
          explanation: 'Joining on Bank_Manager produces 2 × 2 = 4 rows for Sunderajan (spurious tuples!) plus 1 × 1 = 1 row for Ramgopal ⇒ 5 rows.'
        },
        {
          id: '2010-CS-Q20', year: 2010, paper: 'CS', qno: 'Q.20', sectionId: 'dbms', subtopic: 'Transactions & Concurrency Control', type: 'MCQ', marks: 1,
          question: 'Which of the following concurrency control protocols ensure both conflict serializability and freedom from deadlock?\nI. 2-phase locking\nII. Time-stamp ordering',
          options: [{ key: 'A', text: 'I only' }, { key: 'B', text: 'II only' }, { key: 'C', text: 'Both I and II' }, { key: 'D', text: 'Neither I nor II' }],
          answer: 'B',
          explanation: 'Timestamp ordering ensures conflict serializability and is deadlock-free (no waiting). Standard 2PL can deadlock.'
        },
        {
          id: '2009-CS-Q44', year: 2009, paper: 'CS', qno: 'Q.44', sectionId: 'dbms', subtopic: 'Indexing (B and B+ Trees)', type: 'MCQ', marks: 2,
          question: 'The key values 10, 3, 6, 8, 4, 2, 1 are inserted in order into an initially empty B+-tree where internal node order is 3 (max 3 tree pointers) and leaf node order is 2 (max 2 data items). The maximum number of times leaf nodes would get split up as a result of these insertions is:',
          options: [{ key: 'A', text: '2' }, { key: 'B', text: '3' }, { key: 'C', text: '4' }, { key: 'D', text: '5' }],
          answer: 'C',
          explanation: 'Inserting 10, 3 fills leaf [3,10]. Inserting 6 splits (1): [3],[6,10]. Inserting 8 splits (2): [3],[6],[8,10]. Inserting 4 → [3,4]. Inserting 2 splits (3): [2],[3,4]. Inserting 1 → [1,2] or with right-bias [1,2,3] splits (4). Maximum splits = 4.'
        }
];
