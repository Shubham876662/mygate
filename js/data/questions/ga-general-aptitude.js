'use strict';

const GENERAL_APTITUDE_QUESTIONS = [
        {
          id: '2026-CS1-GA3', year: 2026, paper: 'CS1', qno: 'GA Q.3', sectionId: 'ga', subtopic: 'Combinatorics & Spatial Reasoning', type: 'MCQ', marks: 1,
          question: 'Consider a knock-out women’s badminton singles tournament with no ties, where the loser of each game is eliminated. If there are 64 players at the start, how many games must be played in total to declare the winner?',
          options: [{ key: 'A', text: '127' }, { key: 'B', text: '64' }, { key: 'C', text: '63' }, { key: 'D', text: '32' }],
          answer: 'C',
          explanation: 'Each match eliminates exactly 1 player. Leaving 1 winner from 64 players requires 64 − 1 = 63 matches.'
        },
        {
          id: '2026-CS1-GA10', year: 2026, paper: 'CS1', qno: 'GA Q.10', sectionId: 'ga', subtopic: 'Quantitative Aptitude & Probability', type: 'MCQ', marks: 2,
          question: 'An unbiased six-faced die is rolled twice in succession. The probability that the number appearing in the second roll is an integer multiple of the number appearing in the first roll is:',
          options: [{ key: 'A', text: '1/6' }, { key: 'B', text: '5/18' }, { key: 'C', text: '7/18' }, { key: 'D', text: '5/6' }],
          answer: 'C',
          explanation: 'Favorable pairs by first roll: 1→6, 2→3, 3→2, 4→1, 5→1, 6→1. Total = 14 / 36 = 7/18.'
        },
        {
          id: '2025-CS1-GA3', year: 2025, paper: 'CS1', qno: 'GA Q.3', sectionId: 'ga', subtopic: 'Quantitative Aptitude & Probability', type: 'MCQ', marks: 1,
          question: 'The average marks of a class were calculated as 30.8. One student’s marks were mistakenly entered as 24 instead of 42. After correcting the error, the average becomes 31.4. How many students does the class have?',
          options: [{ key: 'A', text: '25' }, { key: 'B', text: '28' }, { key: 'C', text: '30' }, { key: 'D', text: '32' }],
          answer: 'C',
          explanation: 'Sum increases by 42 − 24 = 18 while average rises by 0.6 ⇒ students = 18 / 0.6 = 30.'
        },
        {
          id: '2025-CS1-GA10', year: 2025, paper: 'CS1', qno: 'GA Q.10', sectionId: 'ga', subtopic: 'Combinatorics & Spatial Reasoning', type: 'MCQ', marks: 2,
          question: 'A shop has 4 distinct flavors of ice-cream. One can purchase any number of scoops of any flavor, and the order of scoops is inconsequential. In how many ways can one purchase 3 scoops of ice-cream?',
          options: [{ key: 'A', text: '4' }, { key: 'B', text: '20' }, { key: 'C', text: '24' }, { key: 'D', text: '48' }],
          answer: 'B',
          explanation: 'Combinations with repetition: C(4 + 3 − 1, 3) = C(6, 3) = 20.'
        },
        {
          id: '2024-CS2-GA9', year: 2024, paper: 'CS2', qno: 'GA Q.9', sectionId: 'ga', subtopic: 'Combinatorics & Spatial Reasoning', type: 'MCQ', marks: 2,
          question: 'A cube is to be cut into 8 pieces of equal size and shape. Each cut must be straight and go all the way through the cube. The minimum number of such cuts required is:',
          options: [{ key: 'A', text: '3' }, { key: 'B', text: '4' }, { key: 'C', text: '7' }, { key: 'D', text: '8' }],
          answer: 'A',
          explanation: 'One bisecting plane along each of the 3 axes (X, Y, Z) yields 2 × 2 × 2 = 8 identical smaller cubes.'
        },
        {
          id: '2017-CS2-GA60', year: 2017, paper: 'CS2', qno: 'GA Q.60', sectionId: 'ga', subtopic: 'Quantitative Aptitude & Probability', type: 'MCQ', marks: 1,
          question: 'There are 3 red socks, 4 green socks and 3 blue socks. You choose 2 socks. The probability that they are of the same colour is:',
          options: [{ key: 'A', text: '1/5' }, { key: 'B', text: '7/30' }, { key: 'C', text: '1/4' }, { key: 'D', text: '4/15' }],
          answer: 'D',
          explanation: 'Total pairs = C(10,2) = 45. Matching pairs = C(3,2) + C(4,2) + C(3,2) = 3 + 6 + 3 = 12. Probability = 12 / 45 = 4/15.'
        },
        {
          id: '2016-CS2-GA9', year: 2016, paper: 'CS2', qno: 'GA Q.9', sectionId: 'ga', subtopic: 'Combinatorics & Spatial Reasoning', type: 'MCQ', marks: 2,
          question: 'In a 2 × 4 rectangle grid, each cell is a rectangle. How many rectangles can be observed in the grid?',
          options: [{ key: 'A', text: '21' }, { key: 'B', text: '27' }, { key: 'C', text: '30' }, { key: 'D', text: '36' }],
          answer: 'C',
          explanation: 'A 2 × 4 grid has 3 horizontal lines and 5 vertical lines. Number of rectangles = C(3,2) × C(5,2) = 3 × 10 = 30.'
        },
        {
          id: '2015-CS1-GA5', year: 2015, paper: 'CS1', qno: 'GA Q.5', sectionId: 'ga', subtopic: 'Quantitative Aptitude & Probability', type: 'MCQ', marks: 1,
          question: 'Given Set A = {2, 3, 4, 5} and Set B = {11, 12, 13, 14, 15}, two numbers are randomly selected, one from each set. What is the probability that the sum of the two numbers equals 16?',
          options: [{ key: 'A', text: '0.20' }, { key: 'B', text: '0.25' }, { key: 'C', text: '0.30' }, { key: 'D', text: '0.33' }],
          answer: 'A',
          explanation: 'Total pairs = 4 × 5 = 20. Pairs summing to 16: (2,14), (3,13), (4,12), (5,11) — 4 pairs ⇒ 4 / 20 = 0.20.'
        },
        {
          id: '2014-CS1-GA4', year: 2014, paper: 'CS1', qno: 'GA Q.4', sectionId: 'ga', subtopic: 'Quantitative Aptitude & Probability', type: 'NAT', marks: 1,
          question: 'If (z + 1/z)² = 98, compute (z² + 1/z²): ________.',
          answer: '96', natRange: [96, 96],
          explanation: '(z + 1/z)² = z² + 2 + 1/z² = 98 ⇒ z² + 1/z² = 96.'
        },
        {
          id: '2013-CS-GA61', year: 2013, paper: 'CS', qno: 'GA Q.61', sectionId: 'ga', subtopic: 'Quantitative Aptitude & Probability', type: 'MCQ', marks: 2,
          question: 'Find the sum of the telescoping expression:\n  1/(√1 + √2) + 1/(√2 + √3) + 1/(√3 + √4) + ... + 1/(√80 + √81)',
          options: [{ key: 'A', text: '7' }, { key: 'B', text: '8' }, { key: 'C', text: '9' }, { key: 'D', text: '10' }],
          answer: 'B',
          explanation: 'Rationalizing each term gives (√(k+1) − √k). Summing from k = 1 to 80 telescopes to √81 − √1 = 9 − 1 = 8.'
        },
        {
          id: '2010-CS-GA59', year: 2010, paper: 'CS', qno: 'GA Q.59', sectionId: 'ga', subtopic: 'Quantitative Aptitude & Probability', type: 'MCQ', marks: 1,
          question: '25 persons are in a room. 15 of them play hockey, 17 of them play football and 10 of them play both hockey and football. Then the number of persons playing neither hockey nor football is:',
          options: [{ key: 'A', text: '2' }, { key: 'B', text: '17' }, { key: 'C', text: '13' }, { key: 'D', text: '3' }],
          answer: 'D',
          explanation: '|H ∪ F| = 15 + 17 − 10 = 22. Persons playing neither = 25 − 22 = 3.'
        }
];
