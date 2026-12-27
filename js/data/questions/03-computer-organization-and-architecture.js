'use strict';

const COMPUTER_ORGANIZATION_AND_ARCHITECTURE_QUESTIONS = [
        {
          id: '2026-CS1-Q14', year: 2026, paper: 'CS1', qno: 'Q.14', sectionId: 'coa', subtopic: 'Instruction Set & Addressing Modes', type: 'MCQ', marks: 1,
          question: 'Match each addressing mode in List I with a data element or an element of a data structure (in a high-level language) in List II:',
          table: {
            headers: ['List I (Addressing Mode)', 'List II (High-Level Construct)'],
            rows: [['P. Immediate', '1. Element of an array'], ['Q. Indirect', '2. Pointer'], ['R. Base with index', '3. Element of a record'], ['S. Base with offset/displacement', '4. Constant']]
          },
          options: [{ key: 'A', text: 'P-4, Q-3, R-1, S-2' }, { key: 'B', text: 'P-4, Q-2, R-1, S-3' }, { key: 'C', text: 'P-1, Q-4, R-3, S-2' }, { key: 'D', text: 'P-2, Q-3, R-1, S-4' }],
          answer: 'B',
          explanation: 'Immediate → Constant (4), Indirect → Pointer (2), Base+Index → Array element (1), Base+Offset → Record field (3).'
        },
        {
          id: '2026-CS1-Q38', year: 2026, paper: 'CS1', qno: 'Q.38', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'MCQ', marks: 2,
          question: 'The size of the physical address space of a processor is 2³² bytes. The capacity of a cache memory unit is 2²³ bytes. The cache block size is 128 bytes. The cache memory unit can be built as a direct-mapped cache or as a K-way set-associative cache, where K = 2^L and L ∈ {1, 2, 3}. Let the length of the TAG field be M bits for the direct-mapped cache, and N bits for the set-associative cache. Which one of the following options is true?',
          options: [{ key: 'A', text: 'N = M + L' }, { key: 'B', text: 'N = M − L' }, { key: 'C', text: 'N = M + K' }, { key: 'D', text: 'N = M − K' }],
          answer: 'A',
          explanation: 'Increasing associativity by 2^L divides the number of sets by 2^L, reducing index bits by L and adding L bits to the tag: N = M + L.'
        },
        {
          id: '2026-CS2-Q18', year: 2026, paper: 'CS2', qno: 'Q.18', sectionId: 'coa', subtopic: 'I/O Interface (Interrupt & DMA)', type: 'MCQ', marks: 1,
          question: 'Consider the following two statements about interrupt handling mechanisms in a CPU:\nS1: In non-vectored interrupt mechanism, it usually takes more time to start the Interrupt Service Routine (ISR) when compared to that in a vectored interrupt mechanism.\nS2: In daisy-chain interrupt mechanism, the CPU polls all the input devices individually to determine the source of the interrupt.\nWhich one of the following options is correct?',
          options: [{ key: 'A', text: 'Both S1 and S2 are true' }, { key: 'B', text: 'Both S1 and S2 are false' }, { key: 'C', text: 'S1 is true and S2 is false' }, { key: 'D', text: 'S1 is false and S2 is true' }],
          answer: 'C',
          explanation: 'Vectored interrupts provide the ISR address directly (S1 true). Daisy chaining uses hardware INTA propagation rather than software polling (S2 false).'
        },
        {
          id: '2026-CS2-Q57', year: 2026, paper: 'CS2', qno: 'Q.57', sectionId: 'coa', subtopic: 'Instruction Pipelining & Hazards', type: 'NAT', marks: 2,
          question: 'A non-pipelined instruction execution unit operating at 1.6 GHz takes an average of 5 clock cycles per instruction. The pipelined design targets 1 instruction per cycle but operates at 1.2 GHz due to overheads. During program execution, 30% of instructions incur a 2-cycle hazard stall. The speedup obtained by the pipelined design over the non-pipelined one is ________. (Rounded off to two decimal places)',
          answer: '2.34', natRange: [2.33, 2.35],
          explanation: 'Non-pipelined time/instr = 5 / 1.6 = 3.125 ns. Pipelined CPI = 1 + 0.3×2 = 1.6; time/instr = 1.6 / 1.2 = 4/3 ns. Speedup = 3.125 / (4/3) = 2.34.'
        },
        {
          id: '2025-CS1-Q36', year: 2025, paper: 'CS1', qno: 'Q.36', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'MCQ', marks: 2,
          question: 'Consider a memory system with 1M bytes of main memory and 16K bytes of cache memory. Assume that the processor generates a 20-bit memory address, and the cache block size is 16 bytes. If the cache uses direct mapping, how many bits will be required to store all the tag values? (Assume 1K = 2¹⁰, 1M = 2²⁰.)',
          options: [{ key: 'A', text: '6 × 2¹⁰' }, { key: 'B', text: '8 × 2¹⁰' }, { key: 'C', text: '2¹²' }, { key: 'D', text: '2¹⁴' }],
          answer: 'A',
          explanation: 'Cache lines = 16KB / 16B = 2¹⁰ (10 index bits), offset = 4 bits, tag = 20 − 10 − 4 = 6 bits/line ⇒ 6 × 2¹⁰ bits.'
        },
        {
          id: '2024-CS2-Q11', year: 2024, paper: 'CS2', qno: 'Q.11', sectionId: 'coa', subtopic: 'I/O Interface (Interrupt & DMA)', type: 'MCQ', marks: 1,
          question: 'Consider a computer with a 4 MHz processor. Its DMA controller can transfer 8 bytes in 1 cycle from a device to main memory through cycle stealing at regular intervals. What is the data transfer rate (in bits per second) of the DMA controller if 1% of the processor cycles are used for DMA?',
          options: [{ key: 'A', text: '2,56,000' }, { key: 'B', text: '3,200' }, { key: 'C', text: '25,60,000' }, { key: 'D', text: '32,000' }],
          answer: 'C',
          explanation: 'Stolen cycles/sec = 0.01 × 4×10⁶ = 40,000. At 64 bits/cycle: 40,000 × 64 = 25,60,000 bps.'
        },
        {
          id: '2023-CS-Q33', year: 2023, paper: 'CS', qno: 'Q.33', sectionId: 'coa', subtopic: 'Instruction Pipelining & Hazards', type: 'NAT', marks: 1,
          question: 'Consider a 3-stage pipelined processor having stage delays of 10 ns, 20 ns, and 14 ns respectively, with no other delays or pipeline hazards. One instruction is fetched every cycle. The total execution time for executing 100 instructions is ________ ns.',
          answer: '2040', natRange: [2040, 2040],
          explanation: 'Clock = max(10, 20, 14) = 20 ns. Total cycles = 3 + 100 − 1 = 102 ⇒ 102 × 20 = 2040 ns.'
        },
        {
          id: '2022-CS-Q33', year: 2022, paper: 'CS', qno: 'Q.33', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'NAT', marks: 1,
          question: 'A cache memory that has a hit rate of 0.8 has an access latency of 10 ns and miss penalty of 100 ns. An optimization reduces the miss rate but increases cache access latency to 15 ns, while miss penalty is unaffected. The minimum hit rate (rounded off to two decimal places) needed after optimization so it does not increase the average memory access time is ________.',
          answer: '0.85', natRange: [0.85, 0.85],
          explanation: 'Initial AMAT = 10 + 0.2×100 = 30 ns. New AMAT = 15 + (1 − h)×100 ≤ 30 ⇒ h ≥ 0.85.'
        },
        {
          id: '2020-CS-Q44', year: 2020, paper: 'CS', qno: 'Q.44', sectionId: 'coa', subtopic: 'Instruction Set & Addressing Modes', type: 'NAT', marks: 2,
          question: 'A processor has 64 registers and uses a 16-bit instruction format. It has two types of instructions: I-type and R-type. Each I-type instruction contains an opcode, a register name, and a 4-bit immediate value. Each R-type instruction contains an opcode and two register names. If there are 8 distinct I-type opcodes, then the maximum number of distinct R-type opcodes is ________.',
          answer: '14', natRange: [14, 14],
          explanation: 'I-type uses 6+4 = 10 bits (6-bit opcode, 64 slots). R-type uses 6+6 = 12 bits (4-bit opcode = 4 I-type slots each). Free slots = 64 − 8 = 56 ⇒ 56 / 4 = 14.'
        },
        {
          id: '2017-CS2-Q53', year: 2017, paper: 'CS2', qno: 'Q.53', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'NAT', marks: 2,
          question: 'Consider a machine with a byte-addressable main memory of 2³² bytes divided into blocks of size 32 bytes. Assume that a direct-mapped cache having 512 cache lines is used with this machine. The size of the tag field in bits is ________.',
          answer: '18', natRange: [18, 18],
          explanation: 'Block offset = log₂(32) = 5 bits. Index = log₂(512) = 9 bits. Tag = 32 − 9 − 5 = 18 bits.'
        },
        {
          id: '2017-CS1-Q54', year: 2017, paper: 'CS1', qno: 'Q.54', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'NAT', marks: 2,
          question: 'A cache memory unit with capacity of N words and block size of B words is to be designed. If it is designed as a direct-mapped cache, the length of the TAG field is 10 bits. If the cache unit is now designed as a 16-way set-associative cache, the length of the TAG field is ________ bits.',
          answer: '14', natRange: [14, 14],
          explanation: 'Converting to 16-way (2⁴) set-associative reduces the set index by 4 bits and increases the tag field by 4 bits ⇒ 10 + 4 = 14 bits.'
        },
        {
          id: '2016-CS2-Q32', year: 2016, paper: 'CS2', qno: 'Q.32', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'NAT', marks: 2,
          question: 'The width of the physical address on a machine is 40 bits. The width of the tag field in a 512 KB 8-way set associative cache is ________ bits.',
          answer: '24', natRange: [24, 24],
          explanation: 'Capacity per way = 512 KB / 8 = 64 KB = 2¹⁶ bytes, which determines (index + block offset) = 16 bits. Tag = 40 − 16 = 24 bits.'
        },
        {
          id: '2015-CS1-Q55', year: 2015, paper: 'CS1', qno: 'Q.55', sectionId: 'coa', subtopic: 'Instruction Pipelining & Hazards', type: 'NAT', marks: 2,
          question: 'Consider a non-pipelined processor with a clock rate of 2.5 gigahertz and average cycles per instruction of four. The same processor is upgraded to a pipelined processor with five stages; but due to the internal pipeline delay, the clock speed is reduced to 2 gigahertz. Assume that there are no stalls in the pipeline. The speedup achieved in this pipelined processor is ________.',
          answer: '3.2', natRange: [3.2, 3.2],
          explanation: 'Non-pipelined time/instr = 4 / 2.5 GHz = 1.6 ns. Pipelined time/instr = 1 / 2 GHz = 0.5 ns. Speedup = 1.6 / 0.5 = 3.2.'
        },
        {
          id: '2014-CS1-Q43', year: 2014, paper: 'CS1', qno: 'Q.43', sectionId: 'coa', subtopic: 'Instruction Pipelining & Hazards', type: 'NAT', marks: 2,
          question: 'Consider a 6-stage instruction pipeline, where all stages are perfectly balanced. Assume that there is no cycle-time overhead of pipelining. When an application is executing on this 6-stage pipeline, the speedup achieved with respect to non-pipelined execution if 25% of the instructions incur 2 pipeline stall cycles is ________.',
          answer: '4', natRange: [4, 4],
          explanation: 'Speedup = k / (1 + stalls/instr) = 6 / (1 + 0.25 × 2) = 6 / 1.5 = 4.'
        },
        {
          id: '2013-CS-Q20', year: 2013, paper: 'CS', qno: 'Q.20', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'MCQ', marks: 1,
          question: 'In a k-way set associative cache, the cache is divided into v sets, each of which consists of k lines. The lines of a set are placed in sequence one after another, and the lines in set s are sequenced before set (s + 1). Main memory blocks are numbered 0 onwards. Main memory block numbered j must be mapped to any one of the cache lines from:',
          options: [
            { key: 'A', text: '(j mod v) * k to (j mod v) * k + (k − 1)' },
            { key: 'B', text: '(j mod v) to (j mod v) + (k − 1)' },
            { key: 'C', text: '(j mod k) to (j mod k) + (v − 1)' },
            { key: 'D', text: '(j mod k) * v to (j mod k) * v + (v − 1)' }
          ],
          answer: 'A',
          explanation: 'Block j maps to set s = (j mod v). Since each set occupies k consecutive lines, set s spans lines s*k through s*k + (k − 1).'
        },
        {
          id: '2012-CS-Q54', year: 2012, paper: 'CS', qno: 'Q.54', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'MCQ', marks: 2,
          question: 'A computer has a 256 KByte, 4-way set associative, write-back data cache with block size of 32 Bytes. The processor sends 32-bit addresses to the cache controller. The number of bits in the tag field of an address is:',
          options: [{ key: 'A', text: '11' }, { key: 'B', text: '14' }, { key: 'C', text: '16' }, { key: 'D', text: '27' }],
          answer: 'C',
          explanation: 'Number of sets = 256 KB / (4 × 32 B) = 2048 = 2¹¹ (11 index bits). Offset = 5 bits. Tag = 32 − 11 − 5 = 16 bits.'
        },
        {
          id: '2011-CS-Q41', year: 2011, paper: 'CS', qno: 'Q.41', sectionId: 'coa', subtopic: 'Instruction Pipelining & Hazards', type: 'MCQ', marks: 2,
          question: 'Consider an instruction pipeline with four combinational stages S1 (5 ns), S2 (6 ns), S3 (11 ns), and S4 (8 ns), with pipeline registers of delay 1 ns between stages and at the end of S4. What is the approximate speedup of the pipeline in steady state under ideal conditions compared to the non-pipelined implementation?',
          options: [{ key: 'A', text: '4.0' }, { key: 'B', text: '2.5' }, { key: 'C', text: '1.1' }, { key: 'D', text: '3.0' }],
          answer: 'B',
          explanation: 'Non-pipelined execution time = 5 + 6 + 11 + 8 = 30 ns. Pipelined cycle time = max(5,6,11,8) + 1 = 12 ns. Speedup = 30 / 12 = 2.5.'
        },
        {
          id: '2010-CS-Q48', year: 2010, paper: 'CS', qno: 'Q.48', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'MCQ', marks: 2,
          question: 'A computer system has an L1 cache (block size 4 words, access time 2 ns), an L2 cache (block size 16 words, access time 20 ns), and main memory (access time 200 ns), connected by 4-word-wide data buses. When there is a miss in L1 cache and a hit in L2 cache, a block is transferred from L2 to L1. What is the time taken for this transfer?',
          options: [{ key: 'A', text: '2 nanoseconds' }, { key: 'B', text: '20 nanoseconds' }, { key: 'C', text: '22 nanoseconds' }, { key: 'D', text: '88 nanoseconds' }],
          answer: 'B',
          explanation: 'L1 block size is 4 words and the bus between L2 and L1 is 4 words wide, so one L2 access of 20 ns transfers the entire 4-word block.'
        },
        {
          id: '2009-CS-Q7', year: 2009, paper: 'CS', qno: 'Q.7', sectionId: 'coa', subtopic: 'Memory Hierarchy & Cache Mapping', type: 'MCQ', marks: 1,
          question: 'How many 32K × 1 RAM chips are needed to provide a memory capacity of 256 K-bytes?',
          options: [{ key: 'A', text: '8' }, { key: 'B', text: '32' }, { key: 'C', text: '64' }, { key: 'D', text: '128' }],
          answer: 'C',
          explanation: 'Total bits required = 256K × 8 bits. Each chip provides 32K × 1 bits ⇒ Chips needed = (256K × 8) / (32K × 1) = 64.'
        }
];
