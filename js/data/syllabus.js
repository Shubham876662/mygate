'use strict';

      /* =====================================================================
         1. OFFICIAL GATE CS SYLLABUS TAXONOMY (Sections 1–10 + General Aptitude)
         ===================================================================== */
      const SYLLABUS_SECTIONS = [
        {
          id: 'eng-math',
          code: '01',
          name: 'Engineering Mathematics',
          shortName: 'Engg. Mathematics',
          description:
            'Discrete Mathematics (Propositional & first-order logic, sets, relations, functions, partial orders, lattices, groups, graphs, combinatorics), Linear Algebra, Calculus, Probability and Statistics.',
          subtopics: [
            'Discrete Mathematics',
            'Linear Algebra',
            'Calculus',
            'Probability and Statistics'
          ]
        },
        {
          id: 'digital-logic',
          code: '02',
          name: 'Digital Logic',
          shortName: 'Digital Logic',
          description:
            'Boolean algebra and minimization (algebraic, Karnaugh map, tabular), design of combinational and sequential circuits, number representation and fixed/floating-point arithmetic.',
          subtopics: [
            'Boolean Algebra & Minimization',
            'Combinational & Sequential Circuits',
            'Number Representation & Arithmetic'
          ]
        },
        {
          id: 'coa',
          code: '03',
          name: 'Computer Organization and Architecture',
          shortName: 'COA',
          description:
            'Instruction set and addressing modes, ALU and control unit design, memory hierarchy and cache mapping, I/O interface (interrupt and DMA), instruction pipelining and hazards.',
          subtopics: [
            'Instruction Set & Addressing Modes',
            'Memory Hierarchy & Cache Mapping',
            'I/O Interface (Interrupt & DMA)',
            'Instruction Pipelining & Hazards'
          ]
        },
        {
          id: 'pds',
          code: '04',
          name: 'Programming and Data Structures',
          shortName: 'Programming & DS',
          description:
            'Programming in C, pointers, recursion, arrays, stacks, queues, linked lists, trees, binary search trees, binary heaps, and graphs.',
          subtopics: [
            'Programming in C & Recursion',
            'Arrays, Stacks & Queues',
            'Linked Lists',
            'Trees, BST & Binary Heaps'
          ]
        },
        {
          id: 'algorithms',
          code: '05',
          name: 'Algorithms',
          shortName: 'Algorithms',
          description:
            'Searching, sorting, hashing, asymptotic worst-case complexity, recurrences, greedy, dynamic programming, divide-and-conquer, graph traversals, MST, and shortest paths.',
          subtopics: [
            'Asymptotic Complexity & Recurrences',
            'Searching, Sorting & Hashing',
            'Greedy, DP & Divide-and-Conquer',
            'Graph Traversals, MST & Shortest Paths'
          ]
        },
        {
          id: 'toc',
          code: '06',
          name: 'Theory of Computation',
          shortName: 'Theory of Computation',
          description:
            'Regular expressions and finite automata, context-free grammars and push-down automata, regular and context-free languages, pumping lemma, Turing machines and undecidability.',
          subtopics: [
            'Regular Expressions & Finite Automata',
            'CFG, CFL & Push-down Automata',
            'Turing Machines & Undecidability'
          ]
        },
        {
          id: 'compiler',
          code: '07',
          name: 'Compiler Design',
          shortName: 'Compiler Design',
          description:
            'Lexical analysis, parsing (LL, LR, SLR, LALR), syntax-directed translation, runtime environments, intermediate code generation, local optimization and data flow analyses.',
          subtopics: [
            'Lexical Analysis & Compiler Phases',
            'Parsing (LL / LR / SLR)',
            'Syntax-Directed Translation',
            'IR, Basic Blocks & Data Flow Analysis'
          ]
        },
        {
          id: 'os',
          code: '08',
          name: 'Operating System',
          shortName: 'Operating System',
          description:
            'System calls, processes, threads, IPC, concurrency and synchronization, deadlock, CPU and I/O scheduling, memory management, virtual memory, and file systems.',
          subtopics: [
            'Processes, Threads & System Calls',
            'Concurrency & Synchronization',
            'Deadlock',
            'CPU & Disk Scheduling',
            'Memory Management & Virtual Memory'
          ]
        },
        {
          id: 'dbms',
          code: '09',
          name: 'Databases',
          shortName: 'Databases',
          description:
            'ER-model, relational model (relational algebra, tuple calculus, SQL), integrity constraints, functional dependencies, normal forms, file organization, indexing (B and B+ trees), transactions and concurrency control.',
          subtopics: [
            'ER-Model & Relational Model',
            'Relational Algebra, Tuple Calculus & SQL',
            'Functional Dependencies & Normalization',
            'Indexing (B and B+ Trees)',
            'Transactions & Concurrency Control'
          ]
        },
        {
          id: 'cn',
          code: '10',
          name: 'Computer Networks',
          shortName: 'Computer Networks',
          description:
            'Layering, switching and performance metrics, data link layer (CRC, MAC, Ethernet), distance vector and link state routing, IPv4 (fragmentation, CIDR, NAT), TCP flow/congestion control, socket API, DNS and HTTP.',
          subtopics: [
            'Data Link Layer, CRC & Ethernet',
            'IPv4, Fragmentation, CIDR & NAT',
            'Routing & Application Layer (DNS/HTTP)',
            'TCP Flow & Congestion Control'
          ]
        },
        {
          id: 'ga',
          code: 'GA',
          name: 'General Aptitude',
          shortName: 'General Aptitude',
          description:
            'Quantitative aptitude, probability, combinatorics, analytical & spatial reasoning from GATE CS papers (2010–2026).',
          subtopics: [
            'Quantitative Aptitude & Probability',
            'Combinatorics & Spatial Reasoning'
          ]
        }
      ];
