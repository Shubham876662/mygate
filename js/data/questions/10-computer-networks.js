'use strict';

const COMPUTER_NETWORKS_QUESTIONS = [
        {
          id: '2026-CS1-Q18', year: 2026, paper: 'CS1', qno: 'Q.18', sectionId: 'cn', subtopic: 'TCP Flow & Congestion Control', type: 'MCQ', marks: 1,
          question: 'With respect to a TCP connection between a client and a server, which one of the following statements is true?',
          options: [
            { key: 'A', text: 'The client and server use a two-way handshake mechanism before data transmission' },
            { key: 'B', text: 'The server cannot initiate closing of the connection before the client initiates closing' },
            { key: 'C', text: 'The TCP connection is half-duplex' },
            { key: 'D', text: 'The client and server can initiate closing of the connection at the same time' }
          ],
          answer: 'D',
          explanation: 'TCP supports simultaneous active close where both peers send FIN at the same time.'
        },
        {
          id: '2026-CS1-Q45', year: 2026, paper: 'CS1', qno: 'Q.45', sectionId: 'cn', subtopic: 'Data Link Layer, CRC & Ethernet', type: 'MCQ', marks: 2,
          question: 'Consider a sliding window protocol over a lossless link with window size W frames, frame size 1000 bits, bandwidth 100 kbps (1k = 10³), and one-way propagation delay 100 ms. Processing and ACK transmission times are zero. What is the minimum window size W required for 100% link utilization?',
          options: [{ key: 'A', text: '10' }, { key: 'B', text: '21' }, { key: 'C', text: '20' }, { key: 'D', text: '11' }],
          answer: 'B',
          explanation: 'Tt = 1000 / 100,000 = 10 ms; Tp = 100 ms. W ≥ 1 + 2(Tp / Tt) = 1 + 20 = 21.'
        },
        {
          id: '2026-CS1-Q56', year: 2026, paper: 'CS1', qno: 'Q.56', sectionId: 'cn', subtopic: 'IPv4, Fragmentation, CIDR & NAT', type: 'MSQ', marks: 2,
          question: 'An ISP having address block 202.16.0.0/15 assigns a block of 6000 IP addresses to a client using CIDR super-netting. Which of the following address blocks can be assigned by the ISP?',
          options: [{ key: 'A', text: '202.16.0.0/19' }, { key: 'B', text: '202.17.64.0/19' }, { key: 'C', text: '202.16.32.0/19' }, { key: 'D', text: '202.17.24.0/19' }],
          answer: ['A', 'B', 'C'],
          explanation: '6000 IPs need /19 (8192 IPs), requiring the 3rd octet to be a multiple of 32 within 202.16.0.0–202.17.255.255. (D) fails alignment (24 mod 32 ≠ 0).'
        },
        {
          id: '2026-CS2-Q33', year: 2026, paper: 'CS2', qno: 'Q.33', sectionId: 'cn', subtopic: 'IPv4, Fragmentation, CIDR & NAT', type: 'NAT', marks: 1,
          question: 'If an IP network uses a subnet mask of 255.255.240.0, the maximum number of IP addresses that can be assigned to network interfaces is ________. (Answer in integer)',
          answer: '4094', natRange: [4094, 4094],
          explanation: '255.255.240.0 is /20, leaving 12 host bits ⇒ 2¹² − 2 = 4094 usable host addresses.'
        },
        {
          id: '2025-CS1-Q40', year: 2025, paper: 'CS1', qno: 'Q.40', sectionId: 'cn', subtopic: 'Routing & Application Layer (DNS/HTTP)', type: 'MCQ', marks: 2,
          question: 'A packet with destination IP address 145.36.109.70 arrives at a router whose routing table is shown below. Which interface will the packet be forwarded to?',
          table: {
            headers: ['Subnet Address', 'Mask (CIDR)', 'Interface'],
            rows: [['145.36.0.0', '/16', 'E1'], ['145.36.128.0', '/17', 'E2'], ['145.36.64.0', '/18', 'E3'], ['145.36.255.0', '/24', 'E4'], ['Default', '--', 'E5']]
          },
          options: [{ key: 'A', text: 'E3' }, { key: 'B', text: 'E1' }, { key: 'C', text: 'E2' }, { key: 'D', text: 'E5' }],
          answer: 'A',
          explanation: '145.36.109.70 matches /16 (E1) and /18 (64..127, E3). Longest Prefix Match selects E3.'
        },
        {
          id: '2024-CS1-Q31', year: 2024, paper: 'CS1', qno: 'Q.31', sectionId: 'cn', subtopic: 'IPv4, Fragmentation, CIDR & NAT', type: 'MSQ', marks: 1,
          question: 'Which of the following fields is/are modified in the IP header of a packet going out of a Network Address Translation (NAT) device from an internal network to an external network?',
          options: [{ key: 'A', text: 'Source IP' }, { key: 'B', text: 'Destination IP' }, { key: 'C', text: 'Header Checksum' }, { key: 'D', text: 'Total Length' }],
          answer: ['A', 'C'],
          explanation: 'Outbound NAT translates the Source IP and updates the IP Header Checksum.'
        },
        {
          id: '2024-CS2-Q55', year: 2024, paper: 'CS2', qno: 'Q.55', sectionId: 'cn', subtopic: 'Data Link Layer, CRC & Ethernet', type: 'NAT', marks: 2,
          question: 'Consider an Ethernet segment with transmission speed 10⁸ bits/sec and maximum length 500 meters. If signal propagation speed is 2 × 10⁸ meters/sec, the minimum frame size (in bits) required for collision detection is ________.',
          answer: '500', natRange: [500, 500],
          explanation: 'Tp = 500 / (2×10⁸) = 2.5 μs. Min frame size = 2 × Tp × B = 5×10⁻⁶ × 10⁸ = 500 bits.'
        },
        {
          id: '2020-CS-Q55', year: 2020, paper: 'CS', qno: 'Q.55', sectionId: 'cn', subtopic: 'TCP Flow & Congestion Control', type: 'NAT', marks: 2,
          question: 'A TCP connection has RTT = 6 ms, receiver advertised window = 50 KB, slow-start threshold = 32 KB, and MSS = 2 KB. Established at t = 0 with no timeouts or errors, the congestion window size (in KB) at time t + 60 ms after all acknowledgements are processed is ________.',
          answer: '44', natRange: [44, 44],
          explanation: '10 RTTs elapse: first 4 RTTs double cwnd 2→4→8→16→32 KB; next 6 RTTs grow linearly by 2 KB/RTT ⇒ 32 + 12 = 44 KB.'
        },
        {
          id: '2017-CS2-Q35', year: 2017, paper: 'CS2', qno: 'Q.35', sectionId: 'cn', subtopic: 'Data Link Layer, CRC & Ethernet', type: 'MCQ', marks: 2,
          question: 'Consider two hosts X and Y connected by a single direct link of rate 10⁶ bits/sec. The distance between X and Y is 10,000 km and propagation speed is 2 × 10⁸ m/sec. Host X sends a file of 50,000 bytes as one large message continuously. Let transmission and propagation delays be p ms and q ms respectively. Then:',
          options: [{ key: 'A', text: 'p = 50 and q = 100' }, { key: 'B', text: 'p = 50 and q = 400' }, { key: 'C', text: 'p = 100 and q = 50' }, { key: 'D', text: 'p = 400 and q = 50' }],
          answer: 'D',
          explanation: 'p = (50,000 × 8) / 10⁶ = 0.4 s = 400 ms. q = 10⁷ m / (2 × 10⁸ m/s) = 0.05 s = 50 ms.'
        },
        {
          id: '2016-CS1-Q53', year: 2016, paper: 'CS1', qno: 'Q.53', sectionId: 'cn', subtopic: 'IPv4, Fragmentation, CIDR & NAT', type: 'NAT', marks: 2,
          question: 'An IP datagram of size 1000 bytes arrives at a router. The router has to forward this packet on a link whose MTU (maximum transmission unit) is 100 bytes. Assume that the size of the IP header is 20 bytes. The number of fragments that the IP datagram will be divided into for transmission is ________.',
          answer: '13', natRange: [13, 13],
          explanation: 'Payload = 1000 − 20 = 980 bytes. Max payload per fragment = 100 − 20 = 80 bytes (divisible by 8). Fragments = ⌈980 / 80⌉ = 13.'
        },
        {
          id: '2015-CS3-Q46', year: 2015, paper: 'CS3', qno: 'Q.46', sectionId: 'cn', subtopic: 'IPv4, Fragmentation, CIDR & NAT', type: 'NAT', marks: 2,
          question: 'In the network 200.10.11.144/27, the fourth octet (in decimal) of the last IP address of the network which can be assigned to a host is ________.',
          answer: '158', natRange: [158, 158],
          explanation: 'For /27 (5 host bits, block size 32), the block containing 144 (10010000₂) spans 128 (10000000₂) to 159 (10011111₂). Since 159 is the broadcast address, the last assignable host octet is 158.'
        },
        {
          id: '2014-CS3-Q26', year: 2014, paper: 'CS3', qno: 'Q.26', sectionId: 'cn', subtopic: 'IPv4, Fragmentation, CIDR & NAT', type: 'NAT', marks: 2,
          question: 'An IP router implementing Classless Inter-domain Routing (CIDR) receives a packet with address 131.23.151.76. Using the routing table below, the identifier of the output interface on which this packet will be forwarded is ________.',
          table: {
            headers: ['Prefix', 'Output Interface Identifier'],
            rows: [['131.16.0.0/12', '3'], ['131.28.0.0/14', '5'], ['131.19.0.0/16', '2'], ['131.22.0.0/15', '1']]
          },
          answer: '1', natRange: [1, 1],
          explanation: '131.23.151.76 matches 131.16.0.0/12 (16–31) and 131.22.0.0/15 (22–23). Longest Prefix Match (/15) selects interface 1.'
        },
        {
          id: '2013-CS-Q36', year: 2013, paper: 'CS', qno: 'Q.36', sectionId: 'cn', subtopic: 'Data Link Layer, CRC & Ethernet', type: 'MCQ', marks: 2,
          question: 'Determine the maximum length of the cable (in km) for transmitting data at a rate of 500 Mbps in an Ethernet LAN with frames of size 10,000 bits. Assume the signal speed in the cable to be 2,00,000 km/s.',
          options: [{ key: 'A', text: '1' }, { key: 'B', text: '2' }, { key: 'C', text: '2.5' }, { key: 'D', text: '5' }],
          answer: 'B',
          explanation: 'Tt = 10,000 / (500 × 10⁶) = 20 μs. For CSMA/CD, 2·Tp ≤ Tt ⇒ Tp ≤ 10 μs. Max length = 10×10⁻⁶ × 200,000 = 2 km.'
        },
        {
          id: '2012-CS-Q34', year: 2012, paper: 'CS', qno: 'Q.34', sectionId: 'cn', subtopic: 'IPv4, Fragmentation, CIDR & NAT', type: 'MCQ', marks: 2,
          question: 'An ISP has the CIDR chunk 245.248.128.0/20. It wants to give half of this chunk to Organization A, and a quarter to Organization B, while retaining the remaining with itself. Which of the following is a valid allocation of addresses to A and B?',
          options: [
            { key: 'A', text: '245.248.136.0/21 and 245.248.128.0/22' },
            { key: 'B', text: '245.248.128.0/21 and 245.248.128.0/22' },
            { key: 'C', text: '245.248.132.0/22 and 245.248.132.0/21' },
            { key: 'D', text: '245.248.136.0/24 and 245.248.132.0/21' }
          ],
          answer: 'A',
          explanation: 'Half of /20 is /21 (either .128.0/21 or .136.0/21) and a quarter is /22. Only (A) allocates disjoint, properly aligned /21 and /22 blocks.'
        },
        {
          id: '2011-CS-Q4', year: 2011, paper: 'CS', qno: 'Q.4', sectionId: 'cn', subtopic: 'Routing & Application Layer (DNS/HTTP)', type: 'MCQ', marks: 1,
          question: 'Consider different activities related to email:\n  m1: Send an email from a mail client to a mail server\n  m2: Download an email from mailbox server to a mail client\n  m3: Checking email in a web browser\nWhich is the application-level protocol used in each activity?',
          options: [
            { key: 'A', text: 'm1: HTTP,  m2: SMTP,  m3: POP' },
            { key: 'B', text: 'm1: SMTP,  m2: FTP,  m3: HTTP' },
            { key: 'C', text: 'm1: SMTP,  m2: POP,  m3: HTTP' },
            { key: 'D', text: 'm1: POP,  m2: SMTP,  m3: IMAP' }
          ],
          answer: 'C',
          explanation: 'SMTP pushes mail to the server, POP downloads mail from the mailbox server, and webmail runs over HTTP.'
        },
        {
          id: '2010-CS-Q15', year: 2010, paper: 'CS', qno: 'Q.15', sectionId: 'cn', subtopic: 'IPv4, Fragmentation, CIDR & NAT', type: 'MCQ', marks: 1,
          question: 'One of the header fields in an IP datagram is the Time-to-Live (TTL) field. Which of the following statements best explains the need for this field?',
          options: [
            { key: 'A', text: 'It can be used to prioritize packets.' },
            { key: 'B', text: 'It can be used to reduce delays.' },
            { key: 'C', text: 'It can be used to optimize throughput.' },
            { key: 'D', text: 'It can be used to prevent packet looping.' }
          ],
          answer: 'D',
          explanation: 'Each router decrements TTL by 1 and discards the packet when TTL reaches 0, preventing infinite routing loops.'
        },
        {
          id: '2009-CS-Q48', year: 2009, paper: 'CS', qno: 'Q.48', sectionId: 'cn', subtopic: 'Data Link Layer, CRC & Ethernet', type: 'MCQ', marks: 2,
          question: 'Let G(x) be the generator polynomial used for CRC checking. What is the condition that should be satisfied by G(x) to detect odd number of bits in error?',
          options: [
            { key: 'A', text: 'G(x) contains more than two terms.' },
            { key: 'B', text: 'G(x) does not divide 1 + x^k, for any k not exceeding the frame length.' },
            { key: 'C', text: '1 + x is a factor of G(x).' },
            { key: 'D', text: 'G(x) has an odd number of terms.' }
          ],
          answer: 'C',
          explanation: 'Any error polynomial E(x) with an odd number of 1-bits satisfies E(1) = 1 (mod 2), so (1 + x) cannot divide E(x). Hence making (1 + x) a factor of G(x) guarantees detection of all odd-bit errors.'
        },
        {
          id: '2009-CS-Q57', year: 2009, paper: 'CS', qno: 'Q.57', sectionId: 'cn', subtopic: 'Data Link Layer, CRC & Ethernet', type: 'MCQ', marks: 2,
          question: 'Frames of 1000 bits are sent over a 10⁶ bps duplex link between two hosts. The propagation time is 25 ms. Frames are to be transmitted into this link to maximally pack them in transit (within the link). What is the minimum number of bits (l) that will be required to represent the sequence numbers distinctly? Assume no time gap between frames.',
          options: [{ key: 'A', text: 'l = 2' }, { key: 'B', text: 'l = 3' }, { key: 'C', text: 'l = 4' }, { key: 'D', text: 'l = 5' }],
          answer: 'D',
          explanation: 'Transmission time per frame = 1000 / 10⁶ = 1 ms. With propagation delay 25 ms, 25 frames can be in transit simultaneously. Minimum sequence bits l = ⌈log₂(25)⌉ = 5.'
        }
];
