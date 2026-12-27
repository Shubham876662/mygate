'use strict';

const OPERATING_SYSTEM_QUESTIONS = [
        {
          id: '2026-CS1-Q29', year: 2026, paper: 'CS1', qno: 'Q.29', sectionId: 'os', subtopic: 'Deadlock', type: 'MSQ', marks: 1,
          question: 'With respect to deadlocks in an operating system, which of the following statements is/are FALSE?',
          options: [
            { key: 'A', text: 'Banker’s algorithm is used to prevent deadlocks' },
            { key: 'B', text: 'Deadlock formation can be prevented by ensuring that the hold and wait condition is not allowed' },
            { key: 'C', text: 'An assignment edge in a resource allocation graph is marked from a process to a resource' },
            { key: 'D', text: 'A safe state guarantees that all processes can finish without formation of a deadlock' }
          ],
          answer: ['A', 'C'],
          explanation: 'Banker’s algorithm is deadlock avoidance (not prevention), and assignment edges run from resource to process.'
        },
        {
          id: '2026-CS1-Q35', year: 2026, paper: 'CS1', qno: 'Q.35', sectionId: 'os', subtopic: 'Deadlock', type: 'NAT', marks: 1,
          question: 'Consider a system consisting of k instances of a resource R shared by 5 processes. Each process requires a maximum of two instances of R and requests/releases one instance at a time. The minimum value of k for the system to be deadlock-free is ________. (Answer in integer)',
          answer: '6', natRange: [6, 6],
          explanation: 'Minimum deadlock-free instances = 5 × (2 − 1) + 1 = 6.'
        },
        {
          id: '2026-CS1-Q63', year: 2026, paper: 'CS1', qno: 'Q.63', sectionId: 'os', subtopic: 'Processes, Threads & System Calls', type: 'NAT', marks: 2,
          question: 'Consider the following program snippet. Assume fork() always succeeds. The total number of times that the printf statement gets executed is ________. (Answer in integer)',
          code: `int main() {
    int i;
    for (i = 0; i < 3; i++) {
        if (fork() == 0) {
            continue;
        }
        break;
    }
    printf("Hello!");
    return 0;
}`,
          answer: '4', natRange: [4, 4],
          explanation: 'Each of the 3 iterations creates 1 child while the parent breaks out to print. Together with the final child exiting after i=2, 4 processes execute printf.'
        },
        {
          id: '2026-CS2-Q55', year: 2026, paper: 'CS2', qno: 'Q.55', sectionId: 'os', subtopic: 'Memory Management & Virtual Memory', type: 'NAT', marks: 2,
          question: 'Memory has 8 non-adjacent holes: 20, 4, 25, 18, 7, 9, 15, and 12 KB. Processes P1 (16 KB) and P2 (9 KB) arrive in order and are allocated via best-fit. After allocation, the number of holes of size less than 8 KB is ________. (Answer in integer)',
          answer: '3', natRange: [3, 3],
          explanation: 'P1 uses 16 KB from the 18 KB hole (leaving 2 KB). P2 uses the exact 9 KB hole. Remaining holes < 8 KB are {4, 2, 7} ⇒ 3.'
        },
        {
          id: '2025-CS1-Q14', year: 2025, paper: 'CS1', qno: 'Q.14', sectionId: 'os', subtopic: 'Memory Management & Virtual Memory', type: 'MCQ', marks: 1,
          question: 'Consider a demand paging system with 32-bit logical address, 20-bit physical address, and page size of 2048 bytes (byte-addressable). What is the maximum number of entries in the page table?',
          options: [{ key: 'A', text: '2²¹' }, { key: 'B', text: '2²⁰' }, { key: 'C', text: '2²²' }, { key: 'D', text: '2²⁴' }],
          answer: 'A',
          explanation: 'Entries = 2³² / 2¹¹ = 2²¹.'
        },
        {
          id: '2025-CS2-Q26', year: 2025, paper: 'CS2', qno: 'Q.26', sectionId: 'os', subtopic: 'CPU & Disk Scheduling', type: 'MCQ', marks: 1,
          question: 'Processes P1, P2, P3, P4 arrive at times 0, 1, 2, and 8 ms with burst times 10, 13, 6, and 9 ms respectively. Using Shortest Remaining Time First (SRTF) scheduling, what is the average turnaround time (in ms)?',
          options: [{ key: 'A', text: '22' }, { key: 'B', text: '15' }, { key: 'C', text: '37' }, { key: 'D', text: '19' }],
          answer: 'D',
          explanation: 'Completion times: P3=8 (TAT 6), P1=16 (TAT 16), P4=25 (TAT 17), P2=38 (TAT 37). Average TAT = 76 / 4 = 19 ms.'
        },
        {
          id: '2024-CS1-Q62', year: 2024, paper: 'CS1', qno: 'Q.62', sectionId: 'os', subtopic: 'Memory Management & Virtual Memory', type: 'NAT', marks: 2,
          question: 'A memory management system uses a 2 KB page size. Pages 0, 1, 2, and 3 are stored in frames 1, 3, 2, and 0, respectively. The physical address (in decimal) corresponding to virtual address 2500 is ________.',
          answer: '6596', natRange: [6596, 6596],
          explanation: 'VA 2500 = page 1, offset 452. Page 1 maps to frame 3 ⇒ PA = 3 × 2048 + 452 = 6596.'
        },
        {
          id: '2023-CS-Q23', year: 2023, paper: 'CS', qno: 'Q.23', sectionId: 'os', subtopic: 'Processes, Threads & System Calls', type: 'MSQ', marks: 1,
          question: 'Which one or more of the following options guarantee that a computer system will transition from user mode to kernel mode?',
          options: [{ key: 'A', text: 'Function Call' }, { key: 'B', text: 'malloc Call' }, { key: 'C', text: 'Page Fault' }, { key: 'D', text: 'System Call' }],
          answer: ['C', 'D'],
          explanation: 'Page faults and system calls always trap to the OS kernel.'
        },
        {
          id: '2022-CS-Q19', year: 2022, paper: 'CS', qno: 'Q.19', sectionId: 'os', subtopic: 'Concurrency & Synchronization', type: 'MCQ', marks: 1,
          question: 'Consider threads T₁, T₂, and T₃ synchronized using binary semaphores S₁, S₂, and S₃. Which initialization of the semaphores prints the sequence BCABCABCA...?',
          code: `T1: while (true) { wait(S3); print("C"); signal(S2); }
T2: while (true) { wait(S1); print("B"); signal(S3); }
T3: while (true) { wait(S2); print("A"); signal(S1); }`,
          options: [
            { key: 'A', text: 'S₁ = 1; S₂ = 1; S₃ = 1' },
            { key: 'B', text: 'S₁ = 1; S₂ = 1; S₃ = 0' },
            { key: 'C', text: 'S₁ = 1; S₂ = 0; S₃ = 0' },
            { key: 'D', text: 'S₁ = 0; S₂ = 1; S₃ = 1' }
          ],
          answer: 'C',
          explanation: 'Setting S₁ = 1, S₂ = 0, S₃ = 0 forces strict order T₂(B) → T₁(C) → T₃(A) → repeat.'
        },
        {
          id: '2020-CS-Q50', year: 2020, paper: 'CS', qno: 'Q.50', sectionId: 'os', subtopic: 'CPU & Disk Scheduling', type: 'NAT', marks: 2,
          question: 'Four processes P₁, P₂, P₃, P₄ arrive at time 0 with burst times 8, 7, 2, and 4 ms. Compare Shortest Job First (SJF) and Round Robin (RR in order P₁..P₄ with quantum 4 ms). The absolute difference between the average turnaround times (in ms, rounded off to 2 decimal places) is ________.',
          answer: '5.25', natRange: [5.25, 5.25],
          explanation: 'SJF avg TAT = 10.5 ms; RR avg TAT = 15.75 ms ⇒ |15.75 − 10.5| = 5.25 ms.'
        },
        {
          id: '2017-CS1-Q24', year: 2017, paper: 'CS1', qno: 'Q.24', sectionId: 'os', subtopic: 'CPU & Disk Scheduling', type: 'NAT', marks: 1,
          question: 'Consider the following CPU processes with arrival times (in milliseconds) and length of CPU bursts (in milliseconds) as given below. If the pre-emptive shortest remaining time first scheduling algorithm is used to schedule the processes, then the average waiting time across all processes is ________ milliseconds.',
          table: {
            headers: ['Process', 'Arrival Time (ms)', 'Burst Time (ms)'],
            rows: [['P1', '0', '7'], ['P2', '3', '3'], ['P3', '5', '5'], ['P4', '6', '2']]
          },
          answer: '3', natRange: [3, 3],
          explanation: 'Schedule: P1(0–3, rem 4), P2(3–6, WT=0), P4(6–8, WT=0), P1(8–12, WT=5), P3(12–17, WT=7). Average waiting time = (5 + 0 + 7 + 0) / 4 = 3 ms.'
        },
        {
          id: '2016-CS2-Q49', year: 2016, paper: 'CS2', qno: 'Q.49', sectionId: 'os', subtopic: 'Concurrency & Synchronization', type: 'NAT', marks: 2,
          question: 'Consider a non-negative counting semaphore S. The operation P(S) decrements S, and V(S) increments S. During an execution, 20 P(S) operations and 12 V(S) operations are issued in some order. The largest initial value of S for which at least one P(S) operation will remain blocked is ________.',
          answer: '7', natRange: [7, 7],
          explanation: 'For at least one P(S) to remain blocked after all 12 V(S) operations complete, S_init + 12 < 20 ⇒ S_init ≤ 7.'
        },
        {
          id: '2015-CS1-Q29', year: 2015, paper: 'CS1', qno: 'Q.29', sectionId: 'os', subtopic: 'Memory Management & Virtual Memory', type: 'NAT', marks: 1,
          question: 'Consider a system with byte-addressable memory, 32-bit logical addresses, 4 kilobyte page size and page table entries of 4 bytes each. The size of the page table in the system in megabytes is ________.',
          answer: '4', natRange: [4, 4],
          explanation: 'Number of pages = 2³² / 2¹² = 2²⁰. Page table size = 2²⁰ × 4 bytes = 4 MB.'
        },
        {
          id: '2014-CS3-Q31', year: 2014, paper: 'CS3', qno: 'Q.31', sectionId: 'os', subtopic: 'Deadlock', type: 'NAT', marks: 2,
          question: 'A system contains three programs and each requires three tape units for its operation. The minimum number of tape units which the system must have such that deadlocks never arise is ________.',
          answer: '7', natRange: [7, 7],
          explanation: 'Minimum deadlock-free units = 3 × (3 − 1) + 1 = 7.'
        },
        {
          id: '2014-CS3-Q33', year: 2014, paper: 'CS3', qno: 'Q.33', sectionId: 'os', subtopic: 'Memory Management & Virtual Memory', type: 'NAT', marks: 2,
          question: 'Consider a paging hardware with a TLB. Assume that the entire page table and all the pages are in the physical memory. It takes 10 milliseconds to search the TLB and 80 milliseconds to access the physical memory. If the TLB hit ratio is 0.6, the effective memory access time (in milliseconds) is ________.',
          answer: '122', natRange: [122, 122],
          explanation: 'EMAT = 0.6 × (10 + 80) + 0.4 × (10 + 80 + 80) = 54 + 68 = 122 ms.'
        },
        {
          id: '2013-CS-Q10', year: 2013, paper: 'CS', qno: 'Q.10', sectionId: 'os', subtopic: 'CPU & Disk Scheduling', type: 'MCQ', marks: 1,
          question: 'A scheduling algorithm assigns priority proportional to the waiting time of a process. Every process starts with priority zero (the lowest priority). The scheduler re-evaluates process priorities every T time units and decides the next process to schedule. Which one of the following is TRUE if processes have no I/O operations and all arrive at time zero?',
          options: [
            { key: 'A', text: 'This algorithm is equivalent to the first-come-first-serve algorithm.' },
            { key: 'B', text: 'This algorithm is equivalent to the round-robin algorithm.' },
            { key: 'C', text: 'This algorithm is equivalent to the shortest-job-first algorithm.' },
            { key: 'D', text: 'This algorithm is equivalent to the shortest-remaining-time-first algorithm.' }
          ],
          answer: 'B',
          explanation: 'After running for T units, the running process drops to the lowest waiting time while all others gained T waiting time, cycling processes identically to Round Robin with quantum T.'
        },
        {
          id: '2012-CS-Q8', year: 2012, paper: 'CS', qno: 'Q.8', sectionId: 'os', subtopic: 'Processes, Threads & System Calls', type: 'MCQ', marks: 1,
          question: 'A process executes the code:\n  fork();\n  fork();\n  fork();\nThe total number of child processes created is:',
          options: [{ key: 'A', text: '3' }, { key: 'B', text: '4' }, { key: 'C', text: '7' }, { key: 'D', text: '8' }],
          answer: 'C',
          explanation: '3 sequential fork() calls produce 2³ = 8 total processes, of which 2³ − 1 = 7 are child processes.'
        },
        {
          id: '2011-CS-Q20', year: 2011, paper: 'CS', qno: 'Q.20', sectionId: 'os', subtopic: 'Memory Management & Virtual Memory', type: 'MCQ', marks: 1,
          question: 'Let the page fault service time be 10 ms in a computer with average memory access time being 20 ns. If one page fault is generated for every 10⁶ memory accesses, what is the effective access time for the memory?',
          options: [{ key: 'A', text: '21 ns' }, { key: 'B', text: '30 ns' }, { key: 'C', text: '23 ns' }, { key: 'D', text: '35 ns' }],
          answer: 'B',
          explanation: '10 ms = 10⁷ ns. EAT ≈ 20 ns + (10⁻⁶ × 10⁷ ns) = 20 + 10 = 30 ns.'
        },
        {
          id: '2010-CS-Q24', year: 2010, paper: 'CS', qno: 'Q.24', sectionId: 'os', subtopic: 'Memory Management & Virtual Memory', type: 'MCQ', marks: 1,
          question: 'A system uses FIFO policy for page replacement. It has 4 page frames with no pages loaded to begin with. The system first accesses 100 distinct pages in some order and then accesses the same 100 pages but now in the reverse order. How many page faults will occur?',
          options: [{ key: 'A', text: '196' }, { key: 'B', text: '192' }, { key: 'C', text: '197' }, { key: 'D', text: '195' }],
          answer: 'A',
          explanation: 'First 100 accesses cause 100 faults, leaving pages 97, 98, 99, 100 in memory. In reverse order, the first 4 accesses (100, 99, 98, 97) are hits, and the remaining 96 fault ⇒ 196 total faults.'
        },
        {
          id: '2009-CS-Q9', year: 2009, paper: 'CS', qno: 'Q.9', sectionId: 'os', subtopic: 'Memory Management & Virtual Memory', type: 'MCQ', marks: 1,
          question: 'In which one of the following page replacement policies, Belady’s anomaly may occur?',
          options: [{ key: 'A', text: 'FIFO' }, { key: 'B', text: 'Optimal' }, { key: 'C', text: 'LRU' }, { key: 'D', text: 'MRU' }],
          answer: 'A',
          explanation: 'FIFO is not a stack algorithm and can suffer more page faults when given more frames (Belady’s anomaly). Optimal and LRU are stack algorithms.'
        }
];
