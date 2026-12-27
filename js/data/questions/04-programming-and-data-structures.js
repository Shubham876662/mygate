'use strict';

const PROGRAMMING_AND_DATA_STRUCTURES_QUESTIONS = [
        {
          id: '2026-CS1-Q34', year: 2026, paper: 'CS1', qno: 'Q.34', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'NAT', marks: 1,
          question: 'Consider the following C program. Assume it compiles and runs successfully. The output of the program is ________. (Answer in integer)',
          code: `#include <stdio.h>

void func(int i, int j) {
    if (i < j) {
        int i = 0;
        while (i < 10) {
            j += 2;
            i++;
        }
    }
    printf("%d", i);
}

int main() {
    int i = 9, j = 10;
    func(i, j);
    return 0;
}`,
          answer: '9', natRange: [9, 9],
          explanation: '"int i = 0;" declares a block-local variable that shadows parameter i inside the if-block. After exiting the block, printf outputs the original parameter i = 9.'
        },
        {
          id: '2026-CS1-Q39', year: 2026, paper: 'CS1', qno: 'Q.39', sectionId: 'pds', subtopic: 'Linked Lists', type: 'MCQ', marks: 2,
          question: 'Consider the following C function that computes the number of nodes in a non-empty singly linked list pointed to by head. Which option gives the correct replacements for E1 and E2?',
          code: `struct node {
    int elt;
    struct node *next;
};

int getListSize(struct node *head) {
    if (E1) return 1;
    return E2;
}`,
          options: [
            { key: 'A', text: 'E1: head == NULL   |   E2: 1 + getListSize(head)' },
            { key: 'B', text: 'E1: head->next == NULL   |   E2: 1 + getListSize(head->next)' },
            { key: 'C', text: 'E1: head == NULL   |   E2: 1 + getListSize(head->next)' },
            { key: 'D', text: 'E1: head->next == NULL   |   E2: 1 + getListSize(head)' }
          ],
          answer: 'B',
          explanation: 'Because the base case returns 1 (counting the last node), it checks head->next == NULL and recurses on head->next.'
        },
        {
          id: '2026-CS1-Q23', year: 2026, paper: 'CS1', qno: 'Q.23', sectionId: 'pds', subtopic: 'Trees, BST & Binary Heaps', type: 'MSQ', marks: 1,
          question: 'Let n be an odd number greater than 100. Consider a binary min-heap with n elements stored in an array P whose index starts from 1. Which of the following indices of P do/does NOT correspond to any leaf node of the min-heap?',
          options: [{ key: 'A', text: '(n + 1) / 2' }, { key: 'B', text: '(n − 1) / 2' }, { key: 'C', text: '(n − 3) / 2' }, { key: 'D', text: 'n' }],
          answer: ['B', 'C'],
          explanation: 'In a 1-indexed binary heap of odd size n, internal nodes occupy 1..(n−1)/2 and leaves occupy (n+1)/2..n.'
        },
        {
          id: '2026-CS1-Q62', year: 2026, paper: 'CS1', qno: 'Q.62', sectionId: 'pds', subtopic: 'Trees, BST & Binary Heaps', type: 'NAT', marks: 2,
          question: 'The following sequence corresponds to the preorder traversal of a binary search tree T:\n  50, 25, 13, 40, 30, 47, 75, 60, 70, 80, 77\nThe position of the element 60 in the postorder traversal of T is ________. (Answer in integer; position begins with 1.)',
          answer: '7', natRange: [7, 7],
          explanation: 'Left subtree of 50 has 5 nodes (positions 1–5). In right subtree (root 75), left child is 60 with right child 70 ⇒ postorder visits 70 (6th) then 60 (7th).'
        },
        {
          id: '2025-CS1-Q61', year: 2025, paper: 'CS1', qno: 'Q.61', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'NAT', marks: 2,
          question: 'The value printed by the given C program is ________. (Answer in integer)',
          code: `#include <stdio.h>

int foo(int S[], int size) {
    if (size == 0) return 0;
    if (size == 1) return 1;
    if (S[0] != S[1]) return 1 + foo(S + 1, size - 1);
    return foo(S + 1, size - 1);
}

int main() {
    int A[] = {0, 1, 2, 2, 2, 0, 0, 1, 1};
    printf("%d", foo(A, 9));
    return 0;
}`,
          answer: '5', natRange: [5, 5],
          explanation: 'foo counts contiguous runs of equal elements: [0], [1], [2,2,2], [0,0], [1,1] ⇒ 5.'
        },
        {
          id: '2024-CS2-Q36', year: 2024, paper: 'CS2', qno: 'Q.36', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'MCQ', marks: 2,
          question: 'What is the output of the following C program?',
          code: `#include <stdio.h>

int main() {
    double a[2] = {20.0, 25.0}, *p, *q;
    p = a;
    q = p + 1;
    printf("%d,%d", (int)(q - p), (int)(*q - *p));
    return 0;
}`,
          options: [{ key: 'A', text: '4,8' }, { key: 'B', text: '1,5' }, { key: 'C', text: '8,5' }, { key: 'D', text: '1,8' }],
          answer: 'B',
          explanation: 'Pointer subtraction (q − p) yields 1 element; (*q − *p) = 25.0 − 20.0 = 5.0 ⇒ prints 1,5.'
        },
        {
          id: '2023-CS-Q13', year: 2023, paper: 'CS', qno: 'Q.13', sectionId: 'pds', subtopic: 'Linked Lists', type: 'MCQ', marks: 1,
          question: 'Let SLLdel delete a node in a singly-linked list given pointers to the node and head. Let DLLdel delete a node in a doubly-linked list given pointers to the node and head. For lists of n nodes, which statement is TRUE about their worst-case time complexities?',
          options: [
            { key: 'A', text: 'SLLdel is O(1) and DLLdel is O(n)' },
            { key: 'B', text: 'Both SLLdel and DLLdel are O(log n)' },
            { key: 'C', text: 'Both SLLdel and DLLdel are O(1)' },
            { key: 'D', text: 'SLLdel is O(n) and DLLdel is O(1)' }
          ],
          answer: 'D',
          explanation: 'Deleting the tail node of an SLL requires O(n) traversal from head to update its predecessor; DLLdel updates prev/next in O(1).'
        },
        {
          id: '2021-CS1-Q21', year: 2021, paper: 'CS1', qno: 'Q.21', sectionId: 'pds', subtopic: 'Arrays, Stacks & Queues', type: 'NAT', marks: 1,
          question: 'Consider the sequence of operations on an empty stack:\n  push(54); push(52); pop(); push(55); push(62); s = pop();\nAnd on an empty queue:\n  enqueue(21); enqueue(24); dequeue(); enqueue(28); enqueue(32); q = dequeue();\nThe value of s + q is ________.',
          answer: '86', natRange: [86, 86],
          explanation: 'Stack pops s = 62; queue dequeues 21 then q = 24. Sum s + q = 86.'
        },
        {
          id: '2020-CS-Q22', year: 2020, paper: 'CS', qno: 'Q.22', sectionId: 'pds', subtopic: 'Arrays, Stacks & Queues', type: 'NAT', marks: 1,
          question: 'Consider the following C program. The output of the program is ________.',
          code: `#include <stdio.h>

int main() {
    int a[4][5] = {
        {1,  2,  3,  4,  5},
        {6,  7,  8,  9,  10},
        {11, 12, 13, 14, 15},
        {16, 17, 18, 19, 20}
    };
    printf("%d\\n", *(*(a + **a + 2) + 3));
    return (0);
}`,
          answer: '19', natRange: [19, 19],
          explanation: '**a = a[0][0] = 1, so *(*(a + 3) + 3) = a[3][3] = 19.'
        },
        {
          id: '2017-CS2-Q54', year: 2017, paper: 'CS2', qno: 'Q.54', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'NAT', marks: 2,
          question: 'Consider the following C program. The output of the program is ________.',
          code: `#include <stdio.h>

int main() {
    int m = 10;
    int n, n1;
    n = ++m;
    n1 = m++;
    n--;
    --n1;
    n -= n1;
    printf("%d", n);
    return 0;
}`,
          answer: '0', natRange: [0, 0],
          explanation: 'n = ++m sets m=11, n=11. n1 = m++ sets n1=11, m=12. n-- makes n=10, --n1 makes n1=10. n -= n1 sets n = 0.'
        },
        {
          id: '2016-CS1-Q15', year: 2016, paper: 'CS1', qno: 'Q.15', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'NAT', marks: 1,
          question: 'Consider the following C program. The output of the program is ________.',
          code: `#include <stdio.h>

void mystery(int *ptra, int *ptrb) {
    int *temp;
    temp = ptrb;
    ptrb = ptra;
    ptra = temp;
}

int main() {
    int a = 2016, b = 0, c = 4, d = 42;
    mystery(&a, &b);
    if (a < c) mystery(&c, &a);
    mystery(&a, &d);
    printf("%d\\n", a);
}`,
          answer: '2016', natRange: [2016, 2016],
          explanation: 'mystery() only swaps local copies of the pointer parameters without dereferencing them, so a remains 2016.'
        },
        {
          id: '2015-CS1-Q34', year: 2015, paper: 'CS1', qno: 'Q.34', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'NAT', marks: 1,
          question: 'The output of the following C program is ________.',
          code: `void f1(int a, int b) {
    int c;
    c = a; a = b; b = c;
}
void f2(int *a, int *b) {
    int c;
    c = *a; *a = *b; *b = c;
}
int main() {
    int a = 4, b = 5, c = 6;
    f1(a, b);
    f2(&b, &c);
    printf("%d", c - a - b);
}`,
          answer: '-5', natRange: [-5, -5],
          explanation: 'f1 is pass-by-value (no effect). f2 swaps b and c ⇒ a=4, b=6, c=5. c − a − b = 5 − 4 − 6 = −5.'
        },
        {
          id: '2014-CS1-Q10', year: 2014, paper: 'CS1', qno: 'Q.10', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'MCQ', marks: 1,
          question: 'Consider the following C program. Which one of the following statements is TRUE?',
          code: `#include <stdio.h>

int main() {
    int i;
    int *pi = &i;
    scanf("%d", pi);
    printf("%d\\n", i + 5);
    return 0;
}`,
          options: [
            { key: 'A', text: 'Compilation fails.' },
            { key: 'B', text: 'Execution results in a run-time error.' },
            { key: 'C', text: 'On execution, the value printed is 5 more than the address of variable i.' },
            { key: 'D', text: 'On execution, the value printed is 5 more than the integer value entered.' }
          ],
          answer: 'D',
          explanation: 'pi holds the valid address &i, so scanf("%d", pi) stores the entered integer directly into i, and printf prints i + 5.'
        },
        {
          id: '2013-CS-Q43', year: 2013, paper: 'CS', qno: 'Q.43', sectionId: 'pds', subtopic: 'Trees, BST & Binary Heaps', type: 'MCQ', marks: 2,
          question: 'The preorder traversal sequence of a binary search tree is 30, 20, 10, 15, 25, 23, 39, 35, 42. Which one of the following is the postorder traversal sequence of the same tree?',
          options: [
            { key: 'A', text: '10, 20, 15, 23, 25, 35, 42, 39, 30' },
            { key: 'B', text: '15, 10, 25, 23, 20, 42, 35, 39, 30' },
            { key: 'C', text: '15, 20, 10, 23, 25, 42, 35, 39, 30' },
            { key: 'D', text: '15, 10, 23, 25, 20, 35, 42, 39, 30' }
          ],
          answer: 'D',
          explanation: 'Left subtree of 30 (root 20): left is 10→right 15 (post: 15, 10), right is 25→left 23 (post: 23, 25) ⇒ 15, 10, 23, 25, 20. Right subtree (root 39): 35, 42, 39. Finally root 30.'
        },
        {
          id: '2012-CS-Q35', year: 2012, paper: 'CS', qno: 'Q.35', sectionId: 'pds', subtopic: 'Arrays, Stacks & Queues', type: 'MCQ', marks: 2,
          question: 'Suppose a circular queue of capacity (n − 1) elements is implemented with an array of n elements. Assume that insertion and deletion use index variables REAR and FRONT, initially REAR = FRONT = 0. The conditions to detect queue full and queue empty are:',
          options: [
            { key: 'A', text: 'full: (REAR + 1) mod n == FRONT   |   empty: REAR == FRONT' },
            { key: 'B', text: 'full: (REAR + 1) mod n == FRONT   |   empty: (FRONT + 1) mod n == REAR' },
            { key: 'C', text: 'full: REAR == FRONT   |   empty: (REAR + 1) mod n == FRONT' },
            { key: 'D', text: 'full: (FRONT + 1) mod n == REAR   |   empty: REAR == FRONT' }
          ],
          answer: 'A',
          explanation: 'Leaving one slot unused distinguishes empty (REAR == FRONT) from full ((REAR + 1) mod n == FRONT).'
        },
        {
          id: '2011-CS-Q22', year: 2011, paper: 'CS', qno: 'Q.22', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'MCQ', marks: 1,
          question: 'What does the following fragment of C program print?',
          code: `char c[] = "GATE2011";
char *p = c;
printf("%s", p + p[3] - p[1]);`,
          options: [{ key: 'A', text: 'GATE2011' }, { key: 'B', text: 'E2011' }, { key: 'C', text: '2011' }, { key: 'D', text: '011' }],
          answer: 'C',
          explanation: 'p[3] is \'E\' (ASCII 69) and p[1] is \'A\' (ASCII 65), so p[3] − p[1] = 4. Printing from p + 4 outputs "2011".'
        },
        {
          id: '2010-CS-Q11', year: 2010, paper: 'CS', qno: 'Q.11', sectionId: 'pds', subtopic: 'Programming in C & Recursion', type: 'MCQ', marks: 1,
          question: 'What does the following C program print?',
          code: `#include <stdio.h>

void f(int *p, int *q) {
    p = q;
    *p = 2;
}

int i = 0, j = 1;
int main() {
    f(&i, &j);
    printf("%d %d\\n", i, j);
    return 0;
}`,
          options: [{ key: 'A', text: '2 2' }, { key: 'B', text: '2 1' }, { key: 'C', text: '0 1' }, { key: 'D', text: '0 2' }],
          answer: 'D',
          explanation: 'Reassigning p = q points p to j, so *p = 2 modifies j to 2 while i stays 0.'
        },
        {
          id: '2009-CS-Q37', year: 2009, paper: 'CS', qno: 'Q.37', sectionId: 'pds', subtopic: 'Trees, BST & Binary Heaps', type: 'MCQ', marks: 2,
          question: 'What is the maximum height of any AVL-tree with 7 nodes? Assume that the height of a tree with a single node is 0.',
          options: [{ key: 'A', text: '2' }, { key: 'B', text: '3' }, { key: 'C', text: '4' }, { key: 'D', text: '5' }],
          answer: 'B',
          explanation: 'Minimum nodes in an AVL tree of height h: N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12. With 7 nodes, maximum height is 3.'
        }
];
