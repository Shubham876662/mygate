'use strict';

const DIGITAL_LOGIC_QUESTIONS = [
        {
          id: '2026-CS1-Q22', year: 2026, paper: 'CS1', qno: 'Q.22', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'MSQ', marks: 1,
          question: 'Consider the 8-bit signed integers X, Y and Z represented using the sign-magnitude form. The binary representations of X and Y are:\n  X: 10110100\n  Y: 01001100\nWhich of the following operations to compute Z result(s) in an arithmetic overflow?',
          options: [{ key: 'A', text: 'Z = X + Y' }, { key: 'B', text: 'Z = X − Y' }, { key: 'C', text: 'Z = −X + Y' }, { key: 'D', text: 'Z = −X − Y' }],
          answer: ['B', 'C'],
          explanation: '8-bit sign-magnitude range is [−127, +127]. X = −52, Y = +76. Thus X − Y = −128 and −X + Y = +128 both overflow.'
        },
        {
          id: '2026-CS1-Q36', year: 2026, paper: 'CS1', qno: 'Q.36', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'MCQ', marks: 2,
          question: 'Consider real-valued variables X, Y and Z represented using IEEE 754 single-precision floating-point format:\n  X: 35C00000\n  Y: 34A00000\nLet Z = X + Y. Which one of the following is the binary representation of Z, in hexadecimal notation?',
          options: [{ key: 'A', text: '35C80000' }, { key: 'B', text: '35CC0000' }, { key: 'C', text: '35E80000' }, { key: 'D', text: '35EC0000' }],
          answer: 'C',
          explanation: 'X = 1.5 × 2⁻²⁰, Y = 1.25 × 2⁻²² = 0.3125 × 2⁻²⁰. Sum Z = 1.8125 × 2⁻²⁰ ⇒ fraction bits 1101000... ⇒ 0x35E80000.'
        },
        {
          id: '2026-CS2-Q28', year: 2026, paper: 'CS2', qno: 'Q.28', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'MSQ', marks: 1,
          question: 'In a system, numbers are represented using 4-bit two’s complement form. Consider four numbers N1 = 1011, N2 = 1101, N3 = 1010 and N4 = 1001. Which of the following operations will result in arithmetic overflow?',
          options: [{ key: 'A', text: 'N1 + N2' }, { key: 'B', text: 'N2 + N3' }, { key: 'C', text: 'N3 − N4' }, { key: 'D', text: 'N1 + N4' }],
          answer: ['B', 'D'],
          explanation: '4-bit 2’s complement range is [−8, +7]. N1=−5, N2=−3, N3=−6, N4=−7. N2+N3 = −9 and N1+N4 = −12 underflow.'
        },
        {
          id: '2026-CS2-Q34', year: 2026, paper: 'CS2', qno: 'Q.34', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'NAT', marks: 1,
          question: 'The 32-bit IEEE 754 single precision representation of a number is 0xC2710000. The number in decimal representation is ________. (Rounded off to two decimal places)',
          answer: '-60.25', natRange: [-60.25, -60.25],
          explanation: 'S = 1 (−), E = 132 (exp = 5), 1.F = (1.1110001)₂ ⇒ −(111100.01)₂ = −60.25.'
        },
        {
          id: '2026-CS2-Q40', year: 2026, paper: 'CS2', qno: 'Q.40', sectionId: 'digital-logic', subtopic: 'Boolean Algebra & Minimization', type: 'MCQ', marks: 2,
          question: 'Consider the 4-variable Boolean function F(A, B, C, D) = Σm(0, 1, 2, 3, 8, 9, 10, 11), with A as MSB and D as LSB. Which one of the following options represents the minimal sum-of-products form for F?',
          options: [{ key: 'A', text: 'A′ + B′ + C′ + D′' }, { key: 'B', text: 'B′' }, { key: 'C', text: 'A′·B′ + A·B' }, { key: 'D', text: 'A′' }],
          answer: 'B',
          explanation: 'Minterms 0–3 and 8–11 cover all 8 rows where B = 0, reducing directly to B′.'
        },
        {
          id: '2025-CS2-Q43', year: 2025, paper: 'CS2', qno: 'Q.43', sectionId: 'digital-logic', subtopic: 'Boolean Algebra & Minimization', type: 'MSQ', marks: 2,
          question: 'Given the following Karnaugh Map for a Boolean function F(w, x, y, z), which one or more of the following Boolean expression(s) represent(s) F?',
          table: {
            headers: ['wx \\ yz', '00', '01', '11', '10'],
            rows: [['00', '1', '0', '0', '1'], ['01', '0', '1', '1', '0'], ['11', '0', '1', '1', '0'], ['10', '1', '0', '0', '1']]
          },
          options: [
            { key: 'A', text: 'w′x′y′z′ + wx′y′z′ + w′x′yz′ + wx′yz′ + xz' },
            { key: 'B', text: 'w′x′y′z′ + w′x′yz′ + wx′yz + xz' },
            { key: 'C', text: 'w′x′y′z′ + wx′y′z′ + wx′y′z + xz' },
            { key: 'D', text: 'x′z′ + xz' }
          ],
          answer: ['A', 'D'],
          explanation: 'The center quad is xz and the four corners combine to x′z′ (expanded in option A).'
        },
        {
          id: '2021-CS1-Q24', year: 2021, paper: 'CS1', qno: 'Q.24', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'NAT', marks: 1,
          question: 'Consider the following representation of a number in IEEE 754 single-precision floating point format with a bias of 127:\n  S: 1   E: 10000001   F: 11110000000000000000000\nThe decimal value corresponding to the above representation (rounded to 2 decimal places) is ________.',
          answer: '-7.75', natRange: [-7.75, -7.75],
          explanation: 'S = 1, E = 129 (exp = 2), 1.F = (1.1111)₂ ⇒ −(111.11)₂ = −7.75.'
        },
        {
          id: '2020-CS-Q19', year: 2020, paper: 'CS', qno: 'Q.19', sectionId: 'digital-logic', subtopic: 'Combinational & Sequential Circuits', type: 'NAT', marks: 1,
          question: 'A multiplexer is placed between a group of 32 registers and an accumulator to regulate data movement such that at any given point in time the content of only one register will move to the accumulator. The minimum number of select lines needed for the multiplexer is ________.',
          answer: '5', natRange: [5, 5],
          explanation: 'Selecting 1 out of 32 inputs requires ⌈log₂(32)⌉ = 5 select lines.'
        },
        {
          id: '2017-CS2-Q1', year: 2017, paper: 'CS2', qno: 'Q.1', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'MCQ', marks: 1,
          question: 'The representation of the value of a 16-bit unsigned integer X in hexadecimal number system is BCA9. The representation of the value of X in octal number system is:',
          options: [{ key: 'A', text: '571244' }, { key: 'B', text: '736251' }, { key: 'C', text: '571247' }, { key: 'D', text: '136251' }],
          answer: 'D',
          explanation: '(BCA9)₁₆ = 1011 1100 1010 1001₂. Regrouping in 3-bit chunks from LSB: 001 011 110 010 101 001 = (136251)₈.'
        },
        {
          id: '2016-CS1-Q7', year: 2016, paper: 'CS1', qno: 'Q.7', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'NAT', marks: 1,
          question: 'The 16-bit 2’s complement representation of an integer is 1111 1111 1111 0101; its decimal representation is ________.',
          answer: '-11', natRange: [-11, -11],
          explanation: 'Sign-extended 4-bit 0101: invert bits → 0000 0000 0000 1010, add 1 → 1011₂ = 11. With sign bit 1, value = −11.'
        },
        {
          id: '2015-CS2-Q65', year: 2015, paper: 'CS2', qno: 'Q.65', sectionId: 'digital-logic', subtopic: 'Combinational & Sequential Circuits', type: 'NAT', marks: 2,
          question: 'A half adder is implemented with XOR and AND gates. A full adder is implemented with two half adders and one OR gate. The propagation delay of an XOR gate is twice that of an AND/OR gate. The propagation delay of an AND/OR gate is 1.2 microseconds. A 4-bit ripple-carry binary adder is implemented by using four full adders. The total propagation time of this 4-bit binary adder in microseconds is ________.',
          answer: '19.2', natRange: [19.2, 19.2],
          explanation: 'Each full adder worst-case carry delay = XOR(2.4) + AND(1.2) + OR(1.2) = 4.8 μs. Across 4 rippled stages (per official GATE 2015 key): 4 × 4.8 = 19.2 μs.'
        },
        {
          id: '2014-CS2-Q45', year: 2014, paper: 'CS2', qno: 'Q.45', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'MCQ', marks: 2,
          question: 'A float type variable X is assigned the decimal value −14.25 in IEEE-754 single-precision (32-bit) floating-point format. The representation of X in hexadecimal notation is:',
          options: [{ key: 'A', text: 'C1640000H' }, { key: 'B', text: '416C0000H' }, { key: 'C', text: '41640000H' }, { key: 'D', text: 'C16C0000H' }],
          answer: 'A',
          explanation: '14.25 = (1110.01)₂ = 1.11001 × 2³. S=1, E=127+3=130=(10000010)₂, F=1100100... ⇒ 1100 0001 0110 0100 0000...₂ = C1640000H.'
        },
        {
          id: '2013-CS-Q4', year: 2013, paper: 'CS', qno: 'Q.4', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'MCQ', marks: 1,
          question: 'The smallest integer that can be represented by an 8-bit number in 2’s complement form is:',
          options: [{ key: 'A', text: '−256' }, { key: 'B', text: '−128' }, { key: 'C', text: '−127' }, { key: 'D', text: '0' }],
          answer: 'B',
          explanation: 'An n-bit 2’s complement integer spans [−2ⁿ⁻¹, 2ⁿ⁻¹ − 1]. For n = 8, the minimum is −2⁷ = −128.'
        },
        {
          id: '2012-CS-Q19', year: 2012, paper: 'CS', qno: 'Q.19', sectionId: 'digital-logic', subtopic: 'Combinational & Sequential Circuits', type: 'MCQ', marks: 1,
          question: 'The amount of ROM needed to implement a 4-bit multiplier is:',
          options: [{ key: 'A', text: '64 bits' }, { key: 'B', text: '128 bits' }, { key: 'C', text: '1 Kbits' }, { key: 'D', text: '2 Kbits' }],
          answer: 'D',
          explanation: 'A 4-bit × 4-bit multiplier has 4 + 4 = 8 input address lines (2⁸ = 256 entries) and produces an 8-bit product. ROM size = 256 × 8 = 2048 bits = 2 Kbits.'
        },
        {
          id: '2011-CS-Q15', year: 2011, paper: 'CS', qno: 'Q.15', sectionId: 'digital-logic', subtopic: 'Combinational & Sequential Circuits', type: 'MCQ', marks: 1,
          question: 'The minimum number of D flip-flops needed to design a mod-258 counter is:',
          options: [{ key: 'A', text: '9' }, { key: 'B', text: '8' }, { key: 'C', text: '512' }, { key: 'D', text: '258' }],
          answer: 'A',
          explanation: 'A mod-N counter requires ⌈log₂(N)⌉ flip-flops. Since 2⁸ = 256 < 258 ≤ 512 = 2⁹, 9 flip-flops are required.'
        },
        {
          id: '2010-CS-Q8', year: 2010, paper: 'CS', qno: 'Q.8', sectionId: 'digital-logic', subtopic: 'Number Representation & Arithmetic', type: 'MCQ', marks: 1,
          question: 'P is a 16-bit signed integer. The 2’s complement representation of P is (F87B)₁₆. The 2’s complement representation of 8 * P is:',
          options: [{ key: 'A', text: '(C3D8)₁₆' }, { key: 'B', text: '(187B)₁₆' }, { key: 'C', text: '(F878)₁₆' }, { key: 'D', text: '(987B)₁₆' }],
          answer: 'A',
          explanation: 'Multiplying by 8 shifts left by 3 bits: (F87B)₁₆ = 1111 1000 0111 1011₂ ≪ 3 = 1100 0011 1101 1000₂ = (C3D8)₁₆.'
        },
        {
          id: '2009-CS-Q6', year: 2009, paper: 'CS', qno: 'Q.6', sectionId: 'digital-logic', subtopic: 'Boolean Algebra & Minimization', type: 'MCQ', marks: 1,
          question: 'What is the minimum number of gates required to implement the Boolean function (AB + C) if we have to use only 2-input NOR gates?',
          options: [{ key: 'A', text: '2' }, { key: 'B', text: '3' }, { key: 'C', text: '4' }, { key: 'D', text: '5' }],
          answer: 'B',
          explanation: 'Rewrite in POS form: AB + C = (A + C)(B + C) = ((A + C)′ + (B + C)′)′. This directly maps to 3 two-input NOR gates.'
        }
];
