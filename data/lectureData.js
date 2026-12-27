window.lectureData = [
  {
    "id": 1,
    "number": 1,
    "title": "Algorithms and URM",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy",
    "quickRevision": {
      "summary": "Computability asks which mathematical problems can be solved by an effective algorithm; URMs provide a precise register-machine model.",
      "notes": [
        "Computability theory asks which problems have an effective algorithm; an algorithm is a mechanical, finite procedure that transforms inputs into outputs.",
        "A URM is an idealized machine with infinitely many registers R1,R2,..., each holding a natural number.",
        "The four URM instructions are zero, successor, transfer, and conditional jump; programs are finite sequences of instructions.",
        "A jump compares two registers: equality transfers control to the target instruction; inequality continues to the next instruction.",
        "J(m,m,q) is unconditional because a register always equals itself.",
        "A configuration records the register contents and the next instruction, so tracing a program means updating both.",
        "A URM computes a partial function: it halts with the output in R1 on inputs in the function's domain, and may diverge elsewhere.",
        "A predicate is decidable exactly when its characteristic function is computable and returns 1 for true and 0 for false."
      ],
      "rules": [
        "Z(n): set Rn to 0; S(n): increment Rn; T(m,n): copy Rm into Rn.",
        "J(m,n,q): jump to instruction q when Rm=Rn, otherwise continue; J(m,m,q) is unconditional.",
        "A computation that never halts represents an undefined function value."
      ],
      "sourceSlides": "Slides 3-14"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy"
      },
      {
        "number": 2,
        "title": "1\nComputable Functions",
        "text": "1\nComputable Functions"
      },
      {
        "number": 3,
        "title": "Computability theory",
        "text": "Computability theory\nComputability theory: is that part of the theory of computation dealing with which problems are solvable by algorithms.\n\nTextbook : https://bit.ly/3nWCTqr"
      },
      {
        "number": 4,
        "title": "Algorithm",
        "text": "Algorithm\nAlgorithm (effective procedure): is mechanical rules, or method, or program for performing some math operations.\n\n\n\nAlgorithm is the procedure carried out by the black box to obtain the output from the input.\nEX: f(x,y) = x + y\nAlgorithm is the procedure that add the two number x, y.\nInput \t\t\t\tOutput\n\n\n                             Black Box"
      },
      {
        "number": 5,
        "title": "Unlimited Register Machine",
        "text": "Unlimited Register Machine\nUnlimited Register machine (URM):\nIs a mathematical idealization of a computer.\nIt has an infinite number of registers labeled R1, R2,…. Which contains a natural number r1, r2,…\nIt has four instructions:\nZero instruction: Z(n), to change the contents of Rn to 0.\nSuccessor instruction: S(n) , to increase the contents of Rn by 1. \nTransfer instruction: T(m, n) , to replace the contents of Rn by the number rm contained in Rm.\nJump instruction: J(m, n, q) , the contents of Rn , Rm are compared and then:\nIf rm = rn , then URM proceeds to qth instruction in the program.\nIf m = n (r1 = r1) this called unconditional jump.\nIf rm ≠ rn , then URM proceeds to next instruction in the program."
      },
      {
        "number": 6,
        "title": "Unlimited Register Machine  -  Example",
        "text": "Unlimited Register Machine  -  Example\nConsider the following program P:\nI1: \tJ(1, 2, 6)\nI2:\tS(2)\nI3:\tS(3)\nI4:\tJ(1, 2, 6)\nI5:\tJ(1, 1, 2)\nI6:\tT(3, 1)\nInitial configuration is\n                R1            R2            R3            R4          R5  …."
      },
      {
        "number": 7,
        "title": "Example",
        "text": "Example\nI1: \tJ(1, 2, 6)\nI2:\tS(2)\nI3:\tS(3)\nI4:\tJ(1, 2, 6)\nI5:\tJ(1, 1, 2)\nI6:\tT(3, 1)"
      },
      {
        "number": 8,
        "title": "Example",
        "text": "Example\nI1: \tJ(1, 2, 6)\nI2:\tS(2)\nI3:\tS(3)\nI4:\tJ(1, 2, 6)\nI5:\tJ(1, 1, 2)\nI6:\tT(3, 1)"
      },
      {
        "number": 9,
        "title": "Example",
        "text": "Example\nI1: \tJ(1, 2, 6)\nI2:\tS(2)\nI3:\tS(3)\nI4:\tJ(1, 2, 6)\nI5:\tJ(1, 1, 2)\nI6:\tT(3, 1)"
      },
      {
        "number": 10,
        "title": "URM-Computable functions",
        "text": "URM-Computable functions\nLet f be a partial function from Nn to N.\na) Suppose that P is a program and let a1, a2, … , an, b  N.\ni) The computation P(a1, a2, … , an ) converges to b if \n\tP(a1, a2, … , an ) and in the final configuration b is in R1. We write this P(a1, a2, … , an) b .\n\nii) P URM-computes  f  if , for every\ta1, a2, … , an, b  \n\tP(a1, a2, … , an ) b if and only if  (a1, a2, … , an)  Dom(f) and f (a1, a2, … , an) = b. \nb) The function f is URM-computable if there is a program that URM-computes f .\n\nThe class of URM-computable functions is denoted by C and n-ary URM functions by C n."
      },
      {
        "number": 11,
        "title": "Show that the following function is URM-computable",
        "text": "Show that the following function is URM-computable\nZ(2)\n\tJ(1, 2, 4)\n\tJ(1, 1, 5)\n\tS(2)\n\tT(2, 1)"
      },
      {
        "number": 12,
        "title": "Show that the following functions are URM-computable",
        "text": "Show that the following functions are URM-computable\nx+ y\nAnswer : Page 17 and 18\nAnswer : Page 20 and 21"
      },
      {
        "number": 13,
        "title": "Decidable predicates",
        "text": "Decidable predicates\nPredicate means relation or property (as x < y).\n\nThe predicate M(x) is decidable if there is a characteristic function CM(x) is computable.\nExample:\nSuppose that M(x1, x2, …,. xn) is n-ary predicate;\nThe characteristic function is \n                                   1     if M(x) holds,\nCM(x) =  \n                              0    if M(x) doesn’t hold."
      },
      {
        "number": 14,
        "title": "Show that the (x = 0) predicate is decidable",
        "text": "Show that the (x = 0) predicate is decidable\nThe characteristic function ca(x) is given by:\n\n\n\nwe have shown that this function is computable\nSo the predicate \"x = 0\" is decidable."
      }
    ],
    "sourceFiles": [
      "chapter 1/1.pptx"
    ]
  },
  {
    "id": 2,
    "number": 2,
    "title": "Generating Computable Functions",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy",
    "quickRevision": {
      "summary": "Build computable functions from basic functions by substitution, primitive recursion, and minimization.",
      "notes": [
        "Zero, successor, and projection functions are the basic computable functions; their URM programs are Z(1), S(1), and T(i,1).",
        "Program concatenation joins instruction sequences, adjusting jump targets in the second program by the length of the first.",
        "Substitution is composition: computable inner functions can be passed as arguments to a computable outer function.",
        "Primitive recursion defines values from a base case and the previous value; it is a total function-building operation when its component functions are total.",
        "The course derives arithmetic functions such as addition, multiplication, exponentiation, cut-off subtraction, min, max, quotient, and remainder as computable.",
        "Minimization tests y=0,1,2,... in order and returns the least y making f(x,y)=0.",
        "If no y satisfies the minimization condition, the search does not halt; minimization can therefore produce partial functions.",
        "Decidable predicates stay decidable under negation, conjunction, and disjunction.",
        "URM translations of loops and conditionals use jumps for tests, successor instructions for increments, and unconditional jumps for back-edges."
      ],
      "rules": [
        "Primitive recursion: h(x,0)=f(x); h(x,y+1)=g(x,y,h(x,y)).",
        "Unbounded minimization: mu y[f(x,y)=0] is the least y making the condition true; it can define a partial function.",
        "Characteristic functions: not M = 1-CM; M and Q = CM*CQ; M or Q = max(CM,CQ).",
        "A standard-form program of length s has jump targets at most s+1; when appending another program, add s to its jump targets."
      ],
      "sourceSlides": "Slides 3-14"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy"
      },
      {
        "number": 2,
        "title": "2\nGenerating Computable Functions",
        "text": "2\nGenerating Computable Functions"
      },
      {
        "number": 3,
        "title": "Basic functions",
        "text": "Basic functions\nThe following basic functions are computable:\na) the zero function 0   (  0(x) =0 for all x ) \nb) the successor function x + 1\nc) for each n ≥1 and 1≤ i ≤n. the projection function  given by      (x1, x2, …, xn) = xi .\nProve that they are computable :\na) 0: program Z(l)\nb) x+1:program S(1)\nc)       : program T(i, 1)."
      },
      {
        "number": 4,
        "title": "program standard form",
        "text": "program standard form\nA program P = I1, I2 ,…, IS is in standard form if for every jump instruction J(m, n, q) in P we have q ≤ s+1\nconcatenation of programs\nLet P and Q be programs of lengths s, t respectively, in standard form. The join or concatenation of P and Q written PQ is the program I1, I2 ,…,IS, IS+1,…, IS+t where \n\tP = I1, I2 ,…, IS and \n\tQ = Is+1,…, IS+t \n\twith each jump J(m, n, q) replaced by J(m, n, s + q)."
      },
      {
        "number": 5,
        "title": "1) Substitution",
        "text": "1) Substitution\nSubstitution: is a common way of manufacturing new functions from old is to substitute functions into other functions.\nSuppose that f(y1,…, yk) and g1(x), …, gk(x) are computable functions, where x=(x1, …, xn).\nThen the function h(x) given by  \n\n\nis computable"
      },
      {
        "number": 6,
        "title": "Substitution theorem proof",
        "text": "Substitution theorem proof"
      },
      {
        "number": 7,
        "title": "Substitution theorem proof",
        "text": "Substitution theorem proof"
      },
      {
        "number": 8,
        "title": "2) Recursion",
        "text": "2) Recursion\nRecursion is a method of defining a function by specifying each of its values in terms of previously defined values, and possibly using other already defined functions.\n\n we can find the function h(x, y) by recursion as:\nh(x, 0) ≈ f(x)\nh(x, y + 1) ≈ g(x, y, h(x, y))\n\nThis recursion called primitive recursion."
      },
      {
        "number": 9,
        "title": "Recursion theorem proof",
        "text": "Recursion theorem proof"
      },
      {
        "number": 10,
        "title": "Theorem 4.5 :\u000bthe following functions are computable",
        "text": "Theorem 4.5 :\u000bthe following functions are computable\nx × y, \nxy\ncut-off subtraction, \nmin(x, y), \nmax(x, y), \nrm(x, y)= remainder when y is divided by x,\nqt(x, y)= quotient when y is divided by x\nProof:  page 36 and 37\nxy"
      },
      {
        "number": 11,
        "title": "Algebra of decidability",
        "text": "Algebra of decidability\nSuppose that M(x) and Q(x) are decidable predicates; then the following are also decidable.\n'not M(x) '\n'M(x) and Q(x)'\n'M(x) or Q(x)‘\nProof: Characteristic functions of these predicates are:\n'not M(x) ' : \n'M(x) and Q(x)' : CM(x)CQ(x)\n'M(x) or Q(x)' : max(CM(x), CQ(x))\nEach of these functions on the right is computable provided CM, CQ are, by substitution in functions from Theorem 4.5"
      },
      {
        "number": 12,
        "title": "3) Minimalisation",
        "text": "3) Minimalisation\nMinimalisation. \n\nOne of the simple function-building operations of recursive function theory. If we are given a computable function f(x,y), then we posit another function g which computes the least value of y (a natural number) such that f(x,y) = 0. \n\nWe say that g is created from f by minimization. One way that g might work is to start from 0 and test every natural number in order, stopping at the first value which makes f(x,y) = 0. \n\ng(x) = the least y (μ) such that  f(x,y) = 0."
      },
      {
        "number": 13,
        "title": "Minimalisation Theorem proof",
        "text": "Minimalisation Theorem proof"
      },
      {
        "number": 14,
        "title": "Quiz : Convert the following C++ code segments into equivalent URM code",
        "text": "Quiz : Convert the following C++ code segments into equivalent URM code\na)  for( r = 0; r < n; r++) { for_body }\nb) if( x==y ){if_body} else {else_body}\nc) int i ; do{ do_body } while(i != n);"
      }
    ],
    "sourceFiles": [
      "chapter 2/2.pptx"
    ]
  },
  {
    "id": 3,
    "number": 3,
    "title": "Other Approaches to Computability",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy",
    "quickRevision": {
      "summary": "Several formal models capture the same effectively computable functions, despite using different machine or symbolic rules.",
      "notes": [
        "The fundamental result is that URM, Gödel-Kleene, Turing, Post, and Markov approaches give the same class of effectively computable functions.",
        "Primitive-recursive functions start from zero, successor, and projections and are closed under substitution and primitive recursion.",
        "Partial-recursive functions add unbounded minimization; they may be undefined when the search never succeeds.",
        "A Turing machine has finite control and a tape of squares; it can write/erase symbols, move its head, and change state.",
        "A machine computation proceeds one transition at a time and halts when it reaches a halting state.",
        "A Post system uses a finite alphabet, axioms, and production rules to transform strings.",
        "Post-computability is defined through generation of the graph of a string function; the lecture states it is equivalent to Markov-computability.",
        "Church's thesis identifies intuitive effective computation with formal computability; it is a thesis, not a proved mathematical theorem."
      ],
      "rules": [
        "f is Post-computable iff its graph G(f) is Post-generable.",
        "The lecture states Markov-computability iff Post-computability."
      ],
      "sourceSlides": "Slides 3-11"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy"
      },
      {
        "number": 2,
        "title": "3\nOther approaches to computability",
        "text": "3\nOther approaches to computability"
      },
      {
        "number": 3,
        "title": "Definition of The Fundamental result",
        "text": "Definition of The Fundamental result\nAll proposals for a characteristics of the notion of the effective computability (\nURM, \nGödel-Kleene, \nTuring, \nPost and Markov and \nChurch’s thesis) \ngive rise to the same class of functions, class that we denoted C."
      },
      {
        "number": 4,
        "title": "Recursive Functions",
        "text": "Recursive Functions\nPartial recursive functions (Gödel-Kleene)\nThe class R  of partial recursive functions is the smallest class of partial functions that contains the basic functions 0, x+1, and projection is closed under the operations of substitution , recursion and minimalisation\n\nPrimitive recursive functions \nThe class PR  of primitive recursive functions is the smallest class of functions that contains the basic functions 0, x+1,  and projection is closed under the operations of substitution and recursion.\nprimitive recursive predicate is one whose characteristic function is primitive recursive"
      },
      {
        "number": 5,
        "title": "Turing-computability",
        "text": "Turing-computability\nTuring machine\nTuring machine M is s finite device, which performs operations on a tape. This tape is infinite in both directions and id divided into single squares along its length.\nM is capable of three kinds of simple operations on the tape.\nErase the symbol in the square being scanned and replace by another symbol from the alphabet of M.\nMove the reading head one square to the right of the being scanned square.\nMove the reading head one square to the left of the being scanned square."
      },
      {
        "number": 6,
        "title": "Turing machine example",
        "text": "Turing machine example\na Turing machine (say M) whose action is to work from left to right along the tape. replacing alternate 1s by the symbol 0. M stops when it scans the first blank\n\n\n\nInput \n\n\n\n\nOutput :\nq1 0 R q1\n\tq1 1 0 q2\n\tq2 0 R q2\n\tq2 1 R q1"
      },
      {
        "number": 7,
        "title": "x+y is Turing- computable",
        "text": "x+y is Turing- computable\nq1 1 B q1\n\tq1 B R q2\n\n\tq2 1 B q3\n\tq2 B R q2"
      },
      {
        "number": 8,
        "title": "Systems of Post and Markov",
        "text": "Systems of Post and Markov\nPost and Markov systems based on String of symbols.\n\nThe basic idea of Post was that any\nmathematical or logic system is simply a set of rules specifying how to change one string of symbols (antecedent) into another set of symbols (consequent).\nThis idea is also valid with programs and expert systems where the initial string of symbols is the input data and the output string is some transformation of the input.\n\nSome Definitions\nΣ   = alphabet (finite set of symbols {a1, ……,ak}\nString (word) = any sequence of symbols from Σ \nΣ* = the set of all strings from Σ ({ai1, ……,ain})\nΛ  = the empty string"
      },
      {
        "number": 9,
        "title": "Example",
        "text": "Example\nLet we have a post system with alphabet Σ ={a, b} , axioms Λ, a, b and productions"
      },
      {
        "number": 10,
        "title": "Post-computability",
        "text": "Post-computability\nPost-(canonical) system consists of \na finite alphabet \na finite subset A of  *, the axioms\na finite set Q of productions of the form \ng0S1g1S2….gm-1Smgm  h0Si1h1Si2….Sinhin\n\twhose fixed strings are in *\n\tWe say that system is Post-system over .\n\nPost-computability\n\tf: *   * is Post-computable if G(f) is Post-generable\n\nMarcov-computability\n\tLet f: *   *.\n\tThen f is Marcov-computable iff f is Post-computable"
      },
      {
        "number": 11,
        "title": "Church’s thesis",
        "text": "Church’s thesis\nThe intuitively and informally defined class of effectively computable partial functions coincides exactly with the      class of URM-computable functions."
      }
    ],
    "sourceFiles": [
      "chapter 3/3.pptx"
    ]
  },
  {
    "id": 4,
    "number": 4,
    "title": "Numbering Computable Functions",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy",
    "quickRevision": {
      "summary": "Numbering assigns effective natural-number codes to instructions, programs, and computable functions.",
      "notes": [
        "Denumerable means there is a bijection with N; enumerable means there is a surjection from N onto the set.",
        "Effectively denumerable means the enumeration or coding can be generated effectively, not merely that a mathematical listing exists.",
        "A pairing function and its computable projections encode/decode tuples of natural numbers.",
        "The course assigns beta-codes to URM instructions and combines instruction codes into a gamma-code for a whole program.",
        "A program index e identifies a partial computable function phi_e; the numbering lets us reason about programs as numerical inputs.",
        "The diagonal method constructs a total function that differs from the e-th partial computable function on input e, so the new function is not computable.",
        "The s-m-n (parameterization) theorem compiles fixed parameters into a program index using a total computable function.",
        "Encoding exercises require both directions: compute a program's code, or decode a code into its instruction sequence."
      ],
      "rules": [
        "For instruction codes a1,...,ak, the lecture's program code is gamma(P)=2^a1 + 2^(a1+a2+1) + ... + 2^(a1+...+ak+k-1) - 1.",
        "When decoding or encoding, follow the course's beta instruction-coding convention before applying the program-code formula."
      ],
      "sourceSlides": "Slides 3-15"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy"
      },
      {
        "number": 2,
        "title": "4\nNumbering computable functions",
        "text": "4\nNumbering computable functions"
      },
      {
        "number": 3,
        "title": "Numbering programs",
        "text": "Numbering programs\nA set X is denumerable if there is a bijective  f:Xℕ.\nX = domain\nℕ = Range\nBijective =  f  is bijective if for every y in Y there \n                       is exactly one x in X such that f(x) = y. \n\nA set X is enumerable if there is a surjective g:ℕX."
      },
      {
        "number": 4,
        "title": "I is effectively denumerable. \u000bWhere I  is the set of URM instructions",
        "text": "I is effectively denumerable. \u000bWhere I  is the set of URM instructions"
      },
      {
        "number": 5,
        "title": "I is effectively denumerable. \u000bWhere I  is the set of URM instructions",
        "text": "I is effectively denumerable. \u000bWhere I  is the set of URM instructions\nπ(m,n) = 2m(2n+1) - 1\nπ1(x)= (x+1)\nπ2(x)= ½((x+1)/2 π 1(x) -1)\nπ(m,n,q) = π(π(m-1,n-1),q - 1)\nζ -1(x) = (π1(π1(x)) + 1, π2(π1(x)) + 1,π2(x) + 1)"
      },
      {
        "number": 6,
        "title": "the set P of all URM-programs is effectively denumerable",
        "text": "the set P of all URM-programs is effectively denumerable"
      },
      {
        "number": 7,
        "title": "the set P of all URM-programs is effectively denumerable",
        "text": "the set P of all URM-programs is effectively denumerable\nτ(a1,..,ak)= 2a1 + 2a1+a2+1 + 2a1+a2+a3+2 +..+ 2a1+a2+…+ak + k-1 – 1"
      },
      {
        "number": 8,
        "title": "Example-1",
        "text": "Example-1\nLet P is a program with instructions \n\tT(1,3), \n\tS(4), \n\tZ(6). \n          Find γ(P) ??\nSolution:\nβ(T(1,3)) = 4π(0,2)+2 = 4(20(2x2+1)-1)+2 = 18\nβ(S(4))    = 4x3+1  = 13\nβ(Z(6))    = 4x5+0  = 20\n\nγ(P)    = 218 + 232 + 253 – 1\n                 = 9007203549970431"
      },
      {
        "number": 9,
        "title": "Example-2",
        "text": "Example-2\nFind P4127\nSolution:\n4127 = 25 + 212  – 1\nso P4127 is a program with two instructions I1,I2\n( I1)= 5 = 4×1+ 1\n( I2)=12 – 5 – 1=6 =4×1+2 = 4(1,0)+2\n\nI1 = S(2) and I2 = T(2,1)\n\nSo P4127  is\nS(2) \nT(2,1)\n4128 = 1000000100000 binary"
      },
      {
        "number": 10,
        "title": "Take home exercise",
        "text": "Take home exercise\nFind \n(a)   β( J(3, 4, 2) )\n(b)   β-1( 503 )\n(c)   The code of the following program :\n\t\tT(3, 4),  S(3),  Z(1)\n(d)   P100"
      },
      {
        "number": 11,
        "title": "Numbering computable functions",
        "text": "Numbering computable functions\nDefinition:\n\nFor each a     ℕ, and n ≥ 1:\n\n\n\n\n\n\n\n\nThe symbol a is used to represent the code or index of a function.\nÎ"
      },
      {
        "number": 12,
        "title": "Diagonal method",
        "text": "Diagonal method\nDiagonal method is a method used to construct a total function f  where f isn’t computable.\n\n\n\n\n\n\n\n\n\n\n\n\n The previous theorem is an example of diagonal method. \n The function f is constructed by taking the diagonal entries on the table (circled).\n Thus f(n) is differs from øn(n) for each n.\n Where the function øn(m) is not defined."
      },
      {
        "number": 13,
        "title": "there is a total unary function that is not computable",
        "text": "there is a total unary function that is not computable"
      },
      {
        "number": 14,
        "title": "s-m-n theorem (Parameterization Theorem)",
        "text": "s-m-n theorem (Parameterization Theorem)\nFor each m, n  ≥ 1 there is a total computable (m + 1)-ary function \nSmn (e, x) such that\n\n\n\nProof:\nFor any i ≥ 1 let Q(i,x) be the subroutine that replace the current contents of Ri by x\n\nZ(i)\nS(i)\n.\n.\nS(i)\nx times"
      },
      {
        "number": 15,
        "title": "s-m-n theorem (proof cont.)",
        "text": "s-m-n theorem (proof cont.)\nThen for fixed m,n define Smn (e, x) to be the code number of the following program: \n\n\n\n\n\n\n\n\n\n\n\nFrom this explicit definition, and effectiveness of γ and γ-1, we get Smn is effectively computable.\nHence, by Church’s thesis Smn  is computable."
      }
    ],
    "sourceFiles": [
      "chapter 4/4.pptx"
    ]
  },
  {
    "id": 5,
    "number": 5,
    "title": "Universal Programs and Normal Form",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021",
    "quickRevision": {
      "summary": "A universal program simulates any indexed program; Kleene's normal form expresses halting as a decidable search.",
      "notes": [
        "The universal function evaluates any indexed program: psi(e,x)=phi_e(x), with the input arity understood from the numbering.",
        "A universal program decodes e, reconstructs the program, and simulates its instructions step by step.",
        "The simulation tracks the current register configuration, next instruction, and number of steps; these can be encoded as natural numbers.",
        "The universal program returns the simulated program's R1 value if that program halts; otherwise the universal computation also diverges.",
        "Kleene's normal form replaces the question 'does this computation halt?' with a search for a witness accepted by a decidable predicate.",
        "The normal-form output function U is total; the partial behavior is captured by whether a least witness exists.",
        "W_e is the domain of phi_e, so membership in W_e is recognizable by running program e and waiting for it to halt.",
        "The lecture applies universal programs to combining functions and forming unions of r.e. sets."
      ],
      "rules": [
        "There are a decidable predicate T(e,x,z) and total computable U with phi_e(x) defined iff exists z T(e,x,z).",
        "When defined, phi_e(x)=U(mu z T(e,x,z)); the least successful witness encodes the halting computation."
      ],
      "sourceSlides": "Slides 3-11"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021"
      },
      {
        "number": 2,
        "title": "5\nUniversal programs",
        "text": "5\nUniversal programs"
      },
      {
        "number": 3,
        "title": "Universal functions and universal programs",
        "text": "Universal functions and universal programs\nUniversal programs are programs that in a sense embody all other programs.\n\nConsider the following function:\n\tψ(x,y) ≈ x(y) \n\n The function ψ embodies all the unary computable \n    functions 0, 1, … .\n\n For any particular m, the function g given by g(y)= ψ(m,y) \n    is the computable function m \n\n Hence ψ is the universal function for unary computable functions."
      },
      {
        "number": 4,
        "title": "Definition",
        "text": "Definition\nThe universal function for n-ary computable functions is the (n+1)-ary function ψU defined by:\n\n ψU (e,x1,………, xn) = e    (x1,………, xn)\n\nAny program P that computes ψU would appear to embody all other programs and called universal program.\n(n)\n(n)\n(n)"
      },
      {
        "number": 5,
        "title": "Theorem proof",
        "text": "Theorem proof\nFor each n, the universal function ψU  is computable.\n\nInformal Proof:\n\ne: an index (Pe : means program P with the code number e) \nc: the configuration code of current configuration.\nσ: the current state of URM.\n j: the next step of URM.\n t: number of steps of URM.\n x: the input.\n π: π(m,n) = 2m(2n+1)\nπ1: π1(x) = (x+1)\nπ2: π2(x) = ½((x+1)/2 π 1(x) -1)\nΠ: the product\n(n)"
      },
      {
        "number": 6,
        "title": "Theorem proof cont.",
        "text": "Theorem proof cont.\nAn informal procedure for computing ψU (e,x):\n\nDecode the number e and write out the program Pe. \nNow trace the computations Pe(x) step by step, at each step writing down the configuration of the registers and the next instruction to be obeyed. \nIf and when this computation stops, then the required value ψU (e,x) is the number currently in R1. \n\nBy Church’s thesis: we conclude that ψU (e,x) is computable.\n(n)\n(n)\n(n)"
      },
      {
        "number": 7,
        "title": "Theorem proof cont.",
        "text": "Theorem proof cont.\nThe plan of formal proof shows that the proof depends on \ntwo steps.\nShow how to use a single number σ to code the current situation during the computation.\nShow that there is a computable function expressing the dependence of σ on\ne\nProgram number\nx\nInput\nt\nNumber of steps\nThe current configuration can be specified by single number c as:\n \nc = 2r13r2…. = Π  Piri"
      },
      {
        "number": 8,
        "title": "Theorem proof cont.",
        "text": "Theorem proof cont.\nNow c, j, σ during the configuration can be expressed by:\n\n(1)        cn(e, x, t) = the configuration after t steps of  Pe(x) have been   \tcompleted (the final configuration if Pe(x)↓ in t).\n\n\t\t           the number of the next instruction for Pe(x) \n\t\t           when t steps have been completed.\n\t\t\t\t        if Pe(x) has not stopped after t or \n(2)\tjn(e, x, t) =      \t\t        fewer steps.\n\n\t\t           0\t\t       if Pe(x)↓ in t or fewer steps. \n\n(3)\tσn(e, x, t) = the state of the computation Pe(x) after t steps\n\t\t  = π(cn(e, x, t), jn(e, x, t))"
      },
      {
        "number": 9,
        "title": "Kleene’s normal form theorem",
        "text": "Kleene’s normal form theorem\nThere is a total computable function U(x) and for each n ≥ 1 \na decidable predicate Tn(e, x, z) such that \n\n\t\t(a) e (x)  is defined if and only if z Tn(e, x, z),\n\t\t(b) e (x) ≈ U(μz Tn(e, x, z))\n\nProof:\nWe need to search for a pair of numbers y, t such that Sn(e, x, y, t).\nWe have the μ-operator that enables us to search for single number.\nTo use  μ-operator to search for pairs of numbers we use number z as coding for the pair (z)1, (z)2.  \n\nAs z runs through N, the pair ((z)1, (z)2) runs through N x N.\nThen:    Tn(e, x, z) ≡ Sn(e, x, (z)1, (z)2).\n(n)\n(n)"
      },
      {
        "number": 10,
        "title": "Kleene’s normal form theorem (proof cont.)",
        "text": "Kleene’s normal form theorem (proof cont.)\nFor (a):\nSuppose that e is defined then there are y, t such that Sn(e, x, y, t), so putting z = 2y3t we have Tn(e, x, z).\n\nConversely, if there is z such that Tn(e, x, z), then from the definition of Tn, Pe(x)↓; we find that e(x) is defined.\n\nFor (b):\nFrom the definition of Tn we find that e (x) is defined, then for any z such that Tn(e, x, z), we have e(x) = (z)1.\nSo, if we put U(z) = (z)1 then\n\t\t\te (x) ≈ U(μz Tn(e, x, z))\n(n)\n(n)\n(n)\n(n)\n(n)"
      },
      {
        "number": 11,
        "title": "Applications of the universal program…",
        "text": "Applications of the universal program…\nNow we will see other applications on universal functions.\n\n(a) Combining x and y to form the product x y\n\n(b) Forming the union Wx U Wy from Wx and Wy"
      }
    ],
    "sourceFiles": [
      "chapter 5/5.pptx"
    ]
  },
  {
    "id": 6,
    "number": 6,
    "title": "Decidability and Undecidability",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021",
    "quickRevision": {
      "summary": "Decidability requires a total yes/no procedure; partial decidability only requires halting on positive instances.",
      "notes": [
        "A predicate is decidable iff its characteristic function is computable and always returns a definite 0 or 1.",
        "Undecidable means no total computable decision procedure exists; it does not mean that no positive instances can be recognized.",
        "A partially decidable predicate halts with a positive answer on members, but may run forever on nonmembers; it is also called semi-decidable.",
        "Partially decidable and decidable are not disjoint categories: a decidable predicate is also partially decidable.",
        "Partial decidability is equivalent to being the domain of a partial computable function.",
        "It is also equivalent to an existential definition M(x) iff exists y R(x,y), where R is decidable.",
        "Diagonalization proves the self-membership problem x in W_x and the halting problem undecidable.",
        "The self-halting set K={e: phi_e(e) halts} is r.e. but not recursive; its complement is not r.e.",
        "Sturm's theorem gives an effective way to count distinct real roots of a polynomial in an interval."
      ],
      "rules": [
        "M is partially decidable iff its set is the domain of a partial computable function; equivalently, M(x) iff exists y R(x,y) for a decidable R.",
        "For Sturm's sequence use p0=p, p1=p', then successive negative remainders; roots in (a,b) equal V(a)-V(b) when endpoints are not roots.",
        "The source slide appears to print p0=1; that is a typo for p0=p."
      ],
      "sourceSlides": "Slides 3-14"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021"
      },
      {
        "number": 2,
        "title": "6\nDecidability, undecidability",
        "text": "6\nDecidability, undecidability"
      },
      {
        "number": 3,
        "title": "Introduction",
        "text": "Introduction\nDecidability: means that we have a decision before execution.\n\nA predicate M(x) is said to be decidable if its characteristic function CM is computable.\n\t                    1 \tif  M(x) holds, \n\t\t                0 \tif  M(x) doesn’t hold.\n\nA predicate M(x) is said to be undecidable if its characteristic function                                 CM isn’t computable.\n\nNote that: the following phrases are equal to decidable.\nM(x) is recursively decidable,\nM(x) has recursive decision problem,\nM(x) is solvable,\nM(x) is recursively solvable,\nM(x) is computable.\n\nAn algorithm that computes the characteristic function is called                                  a decision procedure for the predicate M(x)."
      },
      {
        "number": 4,
        "title": "Introduction",
        "text": "Introduction\nAny predicate has three cases of decidability\ndecidable\n\n\n\nIn this example, we are asking the question “Is x even?”, and we expect a 1 which represents yes, and 0 for no. Since a definite answer is the resulting output, we say that the predicate is decidable.\npartially decidable\n\n\n\n\nIn this example, Not every predicate returns a definite answer, such as the question “‘Is the element z in the set W?”’, a convergent output may not be\nReturned.\nundecidable\n\n\n\n\nThe undecidable predicates that return no defined output. When its characteristic function is not computable."
      },
      {
        "number": 5,
        "title": "Partially decidable predicates",
        "text": "Partially decidable predicates\nA predicate M(x) is partially decidable if the characteristic function f given by\n\n\n\n         is partial computable.\n\n\npartially solvable, semi-computable, and recursively enumerable."
      },
      {
        "number": 6,
        "title": "Undecidable problems : Example 1",
        "text": "Undecidable problems : Example 1\n“x  Wx” is undecidable \n\nWe define a characteristic function f such that\n\n\nsuppose that f is computable. We construct a non-computable function g(x) using the diagonalisation method such that\n\n\nwe will use contradiction\nSuppose g(x) is computable then, \n- Consider the case where g(x) = 0                             - consider the case where g(x) = undefined\n\n\n\n\n\nWe find that this is a contradiction.                            Also we find that this is a contradiction.\nSo g(x) is non-computable and also the characteristic function f(x) is non-computable.\nHence, the predicate                 is undecidable."
      },
      {
        "number": 7,
        "title": "Example 2",
        "text": "Example 2\nThe Halting Problem\n\n\n\nProof : the same way\nWe define the characteristic function g(x, y) as\n\n\n\n\nThis is equivalent to"
      },
      {
        "number": 8,
        "title": "undecidability of the Zero Function",
        "text": "undecidability of the Zero Function"
      },
      {
        "number": 9,
        "title": "undecidability of the Zero Function, cont.",
        "text": "undecidability of the Zero Function, cont."
      },
      {
        "number": 10,
        "title": "\"x = y\" is undecidable",
        "text": "\"x = y\" is undecidable"
      },
      {
        "number": 11,
        "title": "predicate M(x) is partially decidable if and only if there is a computable function g(x) such that M(x) iff  x  Domain(",
        "text": "predicate M(x) is partially decidable if and only if there is a computable function g(x) such that M(x) iff  x  Domain(g)"
      },
      {
        "number": 12,
        "title": "predicate M(x) is partially decidable if and only if there is a decidable predicate R(x, y) such that M(x) holds iff  R(",
        "text": "predicate M(x) is partially decidable if and only if there is a decidable predicate R(x, y) such that M(x) holds iff  R(x, y) holds"
      },
      {
        "number": 13,
        "title": "predicate M(x) is partially decidable if and only if there is a decidable predicate R(x, y) such that M(x) holds iff  R(",
        "text": "predicate M(x) is partially decidable if and only if there is a decidable predicate R(x, y) such that M(x) holds iff  R(x, y) holds"
      },
      {
        "number": 14,
        "title": "Sturm theorem (decidability about zeros of polynomials)",
        "text": "Sturm theorem (decidability about zeros of polynomials)\nLet p(x) be a real polynomial, and let p0, p1, …, pr be the sequence of real polynomial given by \np0= 1\np1=p' (the derivative of p)\nfor 0< i< r , there is a polynomial qi such that pi+1 = piqi – pi - 1 with pi +1 0 and degree(pi +1)< degree(pi)\npr – 1 = pr qr \n \nA real number c denote by (c) the number of sign changes in the sequence p0(c), …, pr(c) (ignoring zeros)\n \nSuppose that a, b are real numbers that are not zeros of p(x) and a<b , Then the number of zeros of p(x) in the interval [a, b] is (a) –(b)  ."
      }
    ],
    "sourceFiles": [
      "chapter 6/6.pptx"
    ]
  },
  {
    "id": 7,
    "number": 7,
    "title": "Recursive and Recursively Enumerable Sets",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021",
    "quickRevision": {
      "summary": "This lecture connects recursive and recursively enumerable sets with enumerations, Diophantine equations, and index-set theorems.",
      "notes": [
        "The extent of a predicate M is the set of inputs for which M holds.",
        "A set is recursive iff its characteristic function is computable, equivalently iff membership is decidable.",
        "A set is recursively enumerable (r.e.) iff membership is partially decidable; an algorithm may list its members or halt on members.",
        "A nonempty r.e. set can be enumerated as h(0),h(1),... for a total computable h; repetitions are allowed.",
        "The course's halting set K is an example of an r.e. set that is not recursive.",
        "A Diophantine set is described by an existentially quantified polynomial equation with integer coefficients.",
        "The Matiyasevich theorem presented in the lecture says every r.e. set is Diophantine.",
        "Rice-Shapiro uses finite information about a computable function to characterize r.e. index sets for extensional properties.",
        "A productive set has a computable procedure producing an element outside a listed subset; a creative set is r.e. with productive complement.",
        "A simple set is r.e. and infinite, while its complement contains no infinite r.e. subset; such sets are nonrecursive.",
        "A set is recursive iff both it and its complement are r.e."
      ],
      "rules": [
        "For a nonempty r.e. set, effective enumeration means A={h(0),h(1),...} for a total computable h.",
        "A Diophantine definition has the form x in A iff exists y1,...,yn such that p(x,y1,...,yn)=0 for an integer polynomial p.",
        "For a simple set, the complement contains no infinite r.e. subset; the slide's wording that A itself contains none is inconsistent."
      ],
      "sourceSlides": "Slides 3-11"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021"
      },
      {
        "number": 2,
        "title": "7\nRecursive and \nRecursively enumerable sets",
        "text": "7\nRecursive and \nRecursively enumerable sets"
      },
      {
        "number": 3,
        "title": "Given Predicate  M(x), set A   ℕ, \n       The Set A={x: M(x) holds} \n\tThen set A is called extent of M.\n\nLet A be subse",
        "text": "Given Predicate  M(x), set A   ℕ, \n       The Set A={x: M(x) holds} \n\tThen set A is called extent of M.\n\nLet A be subset of ℕ. The characteristic function of A is the Function CA given by:\n                  \n\t\t\tCA(x) =\n\n\tThen the set A is a recursive set if and only if \n\tCA is computable or equivalently its predicate “x  A” is decidable predicate.\nRecursive Sets"
      },
      {
        "number": 4,
        "title": "Set of even numbers (E)\n\nFirst find the characteristic function of the predicate “x is even” as:\n\n\tf(x) = \n\n\nHence set E",
        "text": "Set of even numbers (E)\n\nFirst find the characteristic function of the predicate “x is even” as:\n\n\tf(x) = \n\n\nHence set E is recursive set.\nExample"
      },
      {
        "number": 5,
        "title": "Recursively enumerable sets",
        "text": "Recursively enumerable sets\nRecursively enumerable set: (non-empty recursive enumerable set) is a set that can be enumerated as A = {h(0), h(1), h(2), …..} where h is a recursive (i.e. total computable) function. \n\nLet A be a subset of N. Then A is recursively enumerable set (r.e.) if the function f given by\n\n\tf(x) =\n\n\tis partially computable or the predicate “x  A” is partially decidable.\n\nExamble \n\tSet K= {x : x  Wx } ; then  K is r.e set"
      },
      {
        "number": 6,
        "title": "A set A  N is diophantine if there is a polynomial p(x, y1, …, yn)  with integer coefficients such that :\n\tx  A iff y",
        "text": "A set A  N is diophantine if there is a polynomial p(x, y1, …, yn)  with integer coefficients such that :\n\tx  A iff y1 … yn ( p(x, y1, …, yn) = 0)\nDiophantine  set"
      },
      {
        "number": 7,
        "title": "Every recursively enumerable set is Diophantine. \n\t\nExplanation\n\tA set S of integers is recursively enumerable precisely",
        "text": "Every recursively enumerable set is Diophantine. \n\t\nExplanation\n\tA set S of integers is recursively enumerable precisely if there is an algorithm that behaves as follows: \n\tWhen given as input an integer n, if n is a member of S, then the algorithm eventually halts; otherwise it runs forever. That is equivalent to saying there is an algorithm that runs forever and lists the members of S. A set S is Diophantine precisely if there is some polynomial with integer coefficients f(n, x1, ..., xk) such that an integer n is in S if and only if there exist some integers x1, ..., xk such that f(n, x1, ..., xk) = 0.\nYuri Matiyasevich's theorem"
      },
      {
        "number": 8,
        "title": "Rice-Shapiro theorem",
        "text": "Rice-Shapiro theorem\nSuppose that A is a set of unary computable functions such that the set {x : x A} is r.e. ,\n\nThen for any computable function f ,\n\tf A iff there is a finite function   f with  A"
      },
      {
        "number": 9,
        "title": "Productive Sets",
        "text": "Productive Sets\nset A is productive if there is a total computable function g such that whenever Wx  A , then g(x)  A \\ Wx . The function g is called a productive function for A (or witness to that fact that  A ≠ Wx). \n\n\nExamples:\nSet A = {x: x ≠ 0}\nSet B = {x: c  Wx}"
      },
      {
        "number": 10,
        "title": "Creative Sets",
        "text": "Creative Sets\nset A is creative if it is r.e. and if its complement A  is productive.\n\n\n\nExamples:- \nSet A = {x: c  Wx}"
      },
      {
        "number": 11,
        "title": "Simple Sets",
        "text": "Simple Sets\nset A is simple if :-\n A is r.e.\nA is infinite . \nA  contains no infinite r.e. subset . \n\nsimple set is neither recursive nor creative .\n\n\nTheorem:\nThere is a simple set"
      },
      {
        "number": 12,
        "title": "the set A is recursive iff A and its complement are r.e",
        "text": "the set A is recursive iff A and its complement are r.e\nProof:"
      },
      {
        "number": 13,
        "title": "the set A is recursive iff A and its complement are r.e    (cont.)",
        "text": "the set A is recursive iff A and its complement are r.e    (cont.)"
      }
    ],
    "sourceFiles": [
      "chapter 7/7.pptx"
    ]
  },
  {
    "id": 8,
    "number": 8,
    "title": "Arithmetic and Gödel's Incompleteness Theorem",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021",
    "quickRevision": {
      "summary": "Formal arithmetic turns mathematical statements and proofs into objects that can be studied effectively.",
      "notes": [
        "Formal arithmetic uses a fixed language with symbols such as 0, 1, +, multiplication, equality, logical connectives, and quantifiers.",
        "Informal claims must be translated into well-formed formulas before they can be discussed as formal statements.",
        "A formal system consists of a set of axioms and an explicit definition of formal proof.",
        "Recursive axioms make the axiom set effectively decidable; proofs can then be checked by a mechanical procedure.",
        "Consistency means the system does not prove a contradiction; completeness means every sentence or its negation is provable.",
        "The lecture's simplified Rosser result says a consistent formal arithmetic system with recursive axioms is incomplete.",
        "The lecture also introduces Peano arithmetic and omega-consistency in its incompleteness discussion.",
        "A decidable predicate can be represented by a formula in the arithmetic language.",
        "Keep truth distinct from provability: a sentence can be true in the standard natural numbers without being provable in a given formal system."
      ],
      "rules": [
        "A decidable predicate can be represented by a formula in the arithmetic language.",
        "The incompleteness conclusion requires the stated consistency and effective (recursive-axiom) assumptions."
      ],
      "sourceSlides": "Slides 3-15"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021"
      },
      {
        "number": 2,
        "title": "8\nArithmetic and Gödel's\nincompleteness theorem",
        "text": "8\nArithmetic and Gödel's\nincompleteness theorem"
      },
      {
        "number": 3,
        "title": "Formal arithmetic",
        "text": "Formal arithmetic\nThe language L has its own alphabet, which includes the symbols 0, 1, +,×, = \nand also symbols for logical notions as follows: ¬('not'), \n    ^('and'), \n     v ('or'), \n    ('implies'), \n    ∀ ('for all'), \n    ∃ ('there exists')."
      },
      {
        "number": 4,
        "title": "Example",
        "text": "Example\nthe false informal statement '5 is even' would be expressed formally in L by the statement"
      },
      {
        "number": 5,
        "title": "set of all possible meaningful statements",
        "text": "set of all possible meaningful statements"
      },
      {
        "number": 6,
        "title": "Two conditions",
        "text": "Two conditions"
      },
      {
        "number": 7,
        "title": "simplified Gödel incompleteness theorem",
        "text": "simplified Gödel incompleteness theorem\nA formal system (A, D) (for the language L) consists of\na set A (the axioms) and \nan explicit definition D of the notion of a formal proof of a statement\nRosser shows that there is no formal system of arithmetic satisfying conditions that A is recursive and consistency and completeness \nIn other words, any consistent formal system of arithmetic having a recursive set of axioms is incomplete."
      },
      {
        "number": 8,
        "title": "simplified Gödel incompleteness theorem",
        "text": "simplified Gödel incompleteness theorem"
      },
      {
        "number": 9,
        "title": "simplified Gödel incompleteness theorem",
        "text": "simplified Gödel incompleteness theorem"
      },
      {
        "number": 10,
        "title": "simplified Gödel incompleteness theorem",
        "text": "simplified Gödel incompleteness theorem"
      },
      {
        "number": 11,
        "title": "Peano arithmetic",
        "text": "Peano arithmetic"
      },
      {
        "number": 12,
        "title": "ω-consistancy",
        "text": "ω-consistancy"
      },
      {
        "number": 13,
        "title": "Gödel incompleteness theorem",
        "text": "Gödel incompleteness theorem"
      },
      {
        "number": 14,
        "title": "Gödel incompleteness (a).",
        "text": "Gödel incompleteness (a)."
      },
      {
        "number": 15,
        "title": "Gödel incompleteness (b).",
        "text": "Gödel incompleteness (b)."
      }
    ],
    "sourceFiles": [
      "chapter 8/8.pptx"
    ]
  },
  {
    "id": 9,
    "number": 9,
    "title": "Reducibility and Degrees",
    "summary": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021",
    "quickRevision": {
      "summary": "Reducibility compares problem difficulty by computably translating instances, then organizes sets into degrees.",
      "notes": [
        "A many-one reduction translates each input once by a total computable function and preserves yes/no membership.",
        "If A <=m B, then a decision procedure for B would give a decision procedure for A; reductions transfer upper bounds on difficulty.",
        "Many-one reducibility is reflexive and transitive; mutual reducibility defines m-equivalence.",
        "An m-degree is an equivalence class under m-equivalence; degrees are partially ordered by reducibility.",
        "The degree structure described in the lecture forms an upper semilattice.",
        "An r.e. set is m-complete if every r.e. set many-one reduces to it; K is the standard example.",
        "The lecture states that m-complete sets are creative and, by Myhill's theorem, creative sets are m-complete.",
        "An oracle machine can ask membership queries to an oracle during its computation; this leads to relative computability.",
        "URMO adds an oracle instruction to the ordinary URM; the deck also covers relativized s-m-n and Turing degrees."
      ],
      "rules": [
        "A <=m B iff there is a total computable f such that x in A iff f(x) in B.",
        "A <=T B means membership in A can be decided by a computation allowed to query an oracle for B.",
        "URMO adds an oracle instruction O(n) to the ordinary URM."
      ],
      "sourceSlides": "Slides 3-16"
    },
    "topics": [
      {
        "number": 1,
        "title": "Computability theory",
        "text": "Computability theory\n(CS 6111)\nComputer Science Premaster\nBy\nMansoura University\nFaculty of Computer and Information\nDepartment of Computer Science\nFirst Semester 2020-2021"
      },
      {
        "number": 2,
        "title": "9\nReducibility and degrees",
        "text": "9\nReducibility and degrees"
      },
      {
        "number": 3,
        "title": "Many-one reducibility",
        "text": "Many-one reducibility\nThe set A is many-one reducible (abbreviated m-reducible) to the set B if there is a total computable function f such that for all x\n    x ∈ A iff    f(x) ∈ B.\nWe shall write this A ≤m B\n\nExample : In chapter VI we showed that K is m-reducible to each of the following sets:\n{x: φx = 0}\n{x: c ∈ Wx}"
      },
      {
        "number": 4,
        "title": "Theorem",
        "text": "Theorem"
      },
      {
        "number": 5,
        "title": "many-one equivalent",
        "text": "many-one equivalent\nThe sets A and B are many-one equivalent (abbreviated m-equivalent)\n   if A ≤m B and B ≤m A. We write this A ≡m B.\n\nMany-one equivalent satisfies :\nReflexivity (A ≡m A)\nSymmetry (if A ≡m B,   then B ≡m A)\nTransitivity (if A ≡m B and B ≡m C ,   then A ≡m C)"
      },
      {
        "number": 6,
        "title": "m-degree",
        "text": "m-degree\nAn m-degree is an equivalence class of sets under the relation ≡m; i.e. it is any class of sets of the form dm(A) for some set A.\n\nLet a, b be m-degrees.\na ≤m b if there are A ∈ a and B ∈ b such that A ≤m B,\na <m b if a ≤m b but a ≠b.\n\nThe relation <m is a partial ordering of m-degrees"
      },
      {
        "number": 7,
        "title": "Theorem",
        "text": "Theorem"
      },
      {
        "number": 8,
        "title": "Theorem",
        "text": "Theorem\nThis structure is known as an upper semi-lattice"
      },
      {
        "number": 9,
        "title": "m-complete",
        "text": "m-complete\nA set is m-complete if it is r.e. and any r.e. set is m-reducible to it\n\nK is m-complete\n\nAny m-complete set is creative.\n\nCreative sets are m-complete.  (Myhill Theorem )"
      },
      {
        "number": 10,
        "title": "Unlimited Register Machine with Oracle (URMO)",
        "text": "Unlimited Register Machine with Oracle (URMO)\nThe URMO is like the URM in all respects except that it can recognize a fifth kind of instruction O(n) for every n ≥ 1. \nThe instruction O(n) is called an oracle instruction.\nTo be able to obey oracle instructions the URMO must be linked to an oracle, which supplies values of some given function x on demand."
      },
      {
        "number": 11,
        "title": "Unlimited Register Machine with Oracle (URMO)",
        "text": "Unlimited Register Machine with Oracle (URMO)"
      },
      {
        "number": 12,
        "title": "URMO-computable (relative computability)",
        "text": "URMO-computable (relative computability)"
      },
      {
        "number": 13,
        "title": "Theorem",
        "text": "Theorem"
      },
      {
        "number": 14,
        "title": "The relativised s-m-n theorem",
        "text": "The relativised s-m-n theorem"
      },
      {
        "number": 15,
        "title": "Turing reducibility and Turing degrees",
        "text": "Turing reducibility and Turing degrees"
      },
      {
        "number": 16,
        "title": "Theorem",
        "text": "Theorem"
      }
    ],
    "sourceFiles": [
      "chapter 9/9.pptx"
    ]
  },
  {
    "id": 10,
    "number": 10,
    "title": "Recursive Operators and the Recursion Theorem",
    "summary": "",
    "quickRevision": {
      "summary": "The final computability lecture studies effective transformations of functions and programs, centered on Kleene's recursion theorem.",
      "notes": [
        "The deck's four blocks are recursive operators, effective operations on computable functions, Kleene's first recursion theorem, and programming-language semantics.",
        "A recursive operator acts on functions; the lecture studies when such operations preserve or effectively transform computability.",
        "Effective operations on computable functions concern constructing new computable behavior from existing functions.",
        "Kleene's first recursion theorem gives a fixed point for an effective transformation of program indices, enabling self-reference in program behavior.",
        "A fixed-point application starts by expressing the desired program transformation as a computable map F on indices.",
        "The final slides connect the theorem to programming-language semantics and recursive program definitions.",
        "The extracted slide text contains section headings but not the theorem's displayed formulas or worked proof; use the original slides for those details."
      ],
      "rules": [
        "Fixed-point form: for a total computable index transformation F, some e satisfies phi_e = phi_F(e).",
        "When applying the theorem, identify the computable transformation F first, then use the fixed-point index e."
      ],
      "sourceSlides": "Slides 2-18"
    },
    "topics": [
      {
        "number": 1,
        "title": "Slide 1",
        "text": ""
      },
      {
        "number": 2,
        "title": "Recursive operators \nEffective operations on computable functions \nThe first Recursion theorem of Kleene\nAn application ",
        "text": "Recursive operators \nEffective operations on computable functions \nThe first Recursion theorem of Kleene\nAn application to the semantics of programming languages\nThis chapter take about four points:"
      },
      {
        "number": 3,
        "title": "Recursive operators",
        "text": "Recursive operators"
      },
      {
        "number": 4,
        "title": "Recursive operators  cont.",
        "text": "Recursive operators  cont."
      },
      {
        "number": 5,
        "title": "Recursive operators  cont.",
        "text": "Recursive operators  cont."
      },
      {
        "number": 6,
        "title": "Recursive operators  cont.",
        "text": "Recursive operators  cont."
      },
      {
        "number": 7,
        "title": "Recursive operators  cont.",
        "text": "Recursive operators  cont."
      },
      {
        "number": 8,
        "title": "Recursive operators  cont.",
        "text": "Recursive operators  cont."
      },
      {
        "number": 9,
        "title": "2- Effective operations on computable functions",
        "text": "2- Effective operations on computable functions"
      },
      {
        "number": 10,
        "title": "Effective operations on computable functions cont.",
        "text": "Effective operations on computable functions cont."
      },
      {
        "number": 11,
        "title": "Effective operations on computable functions cont.",
        "text": "Effective operations on computable functions cont."
      },
      {
        "number": 12,
        "title": "3-The first Recursion theorem of Kleene",
        "text": "3-The first Recursion theorem of Kleene"
      },
      {
        "number": 13,
        "title": "An application to the semantics of programming languages",
        "text": "An application to the semantics of programming languages"
      },
      {
        "number": 14,
        "title": "An application to the semantics of programming languages cont.",
        "text": "An application to the semantics of programming languages cont."
      },
      {
        "number": 15,
        "title": "An application to the semantics of programming languages cont.",
        "text": "An application to the semantics of programming languages cont."
      },
      {
        "number": 16,
        "title": "An application to the semantics of programming languages cont.",
        "text": "An application to the semantics of programming languages cont."
      },
      {
        "number": 17,
        "title": "An application to the semantics of programming languages cont.",
        "text": "An application to the semantics of programming languages cont."
      },
      {
        "number": 18,
        "title": "An application to the semantics of programming languages cont.",
        "text": "An application to the semantics of programming languages cont."
      },
      {
        "number": 19,
        "title": "Thanks!",
        "text": "Thanks!"
      }
    ],
    "sourceFiles": [
      "lectures/ch 10.pptx"
    ]
  },
  {
    "id": 12,
    "number": 12,
    "title": "Complexity of Computation",
    "summary": "Complexity of computation\nMansoura University\nFaculty of Computer Science and information Systems\nDepartment of Computer Science\n2020 - 2021\nComputer Science Premaster",
    "quickRevision": {
      "summary": "Complexity asks how much time and space a computation needs, not just whether it eventually computes the function.",
      "notes": [
        "Computability asks whether a function can be computed; complexity asks whether it can be computed with feasible resources.",
        "A complexity measure is defined relative to a program and input; the lecture counts each URM step as one unit of time.",
        "The cost function records how many steps a program uses on each input, allowing programs for the same function to be compared.",
        "For a Turing machine, time is the number of transitions and space is the amount of tape used.",
        "Complexity classes group problems with similar asymptotic resource bounds, usually measured against input size.",
        "P is presented as efficiently solvable problems; NP as problems whose proposed solutions can be efficiently verified.",
        "The speed-up theorem shows that some computable functions have no best program: another program can achieve a prescribed computable speed-up on almost all inputs.",
        "The lecture also introduces Blum's pseudo-speed-up result and Borodin's gap theorem; learn each theorem's hypotheses from the slides.",
        "Elementary functions are computable and form a natural subclass of the primitive-recursive functions, built by iterating ordinary arithmetic operations."
      ],
      "rules": [
        "Keep the measure explicit: time counts computation steps; space counts tape cells used.",
        "Compare resource use as a function of input size; the lecture's P/NP descriptions are informal complexity-class summaries."
      ],
      "sourceSlides": "Slides 2-30"
    },
    "topics": [
      {
        "number": 1,
        "title": "Complexity of computation",
        "text": "Complexity of computation\nMansoura University\nFaculty of Computer Science and information Systems\nDepartment of Computer Science\n2020 - 2021\nComputer Science Premaster"
      },
      {
        "number": 2,
        "title": "Contents",
        "text": "Contents\nComplexity and complexity measures\nThe Speed-up theorem\nComplexity classes\nThe elementary functions"
      },
      {
        "number": 3,
        "title": "1. Complexity and complexity measures",
        "text": "1. Complexity and complexity measures"
      },
      {
        "number": 4,
        "title": "Complexity and complexity measures",
        "text": "Complexity and complexity measures\nin the real world of computing, the critical question about a function F is not Is F computable?, but rather Is F computable in practical terms? In other words, Is there a program for F that will compute f in the time (or space) we have available?"
      },
      {
        "number": 5,
        "title": "Complexity and complexity measures",
        "text": "Complexity and complexity measures\nUsing the URM approach, we can measure the time taken to compute each value of a function F by a particular program, on the assumption that each step of a URM computation is performed in unit time. The time of computation thus defined is an example of a computational complexity measure that reflects the complexity or efficiency of the program being used."
      },
      {
        "number": 6,
        "title": "Complexity and complexity measures",
        "text": "Complexity and complexity measures\nWith a notion of complexity of computation made precise, it is possible to pursue questions such as How intrinsically complex is a computable function ? and Is it possible to find a 'best' program for computing F ? The theory of computational complexity is a relatively new field of research; we shall present a small sample of results that have a bearing on the questions raised above"
      },
      {
        "number": 7,
        "title": "Time of computation ”Time complexity”",
        "text": "Time of computation ”Time complexity”"
      },
      {
        "number": 8,
        "title": "Time complexity",
        "text": "Time complexity"
      },
      {
        "number": 9,
        "title": "Time complexity",
        "text": "Time complexity"
      },
      {
        "number": 10,
        "title": "Time complexity",
        "text": "Time complexity"
      },
      {
        "number": 11,
        "title": "Time complexity computing",
        "text": "Time complexity computing"
      },
      {
        "number": 12,
        "title": "Other computational complexity measures",
        "text": "Other computational complexity measures"
      },
      {
        "number": 13,
        "title": "With the Turing machine approach there’re two natural complexity measures.\n (i) the number of steps needed to perform a ",
        "text": "With the Turing machine approach there’re two natural complexity measures.\n (i) the number of steps needed to perform a Turing computation.\n(ii) the amount of tape used to perform a computation."
      },
      {
        "number": 14,
        "title": "Slide 14",
        "text": ""
      },
      {
        "number": 15,
        "title": "2. The Speed-up theorem",
        "text": "2. The Speed-up theorem"
      },
      {
        "number": 16,
        "title": "The speed-up theorem",
        "text": "The speed-up theorem\nSuppose that P and Q are programs for computing a total function F, such that for any x\n\n\nWe would naturally say that Q is more than twice as fast as P. One instance of the Speed-up theorem tells us that there is a total function f with the following property: \nif P is any program for f, then there is another program for f that is more than twice as fast on almost all inputs. \nThus, in particular, there can be no best program ‘algorithm’ for computing f ."
      },
      {
        "number": 17,
        "title": "The speed-up theorem",
        "text": "The speed-up theorem\nThe Speed-up theorem will give speed-up by any preassigned (computable) factor: the example above represents speed-up by a factor of 2, given by the computable function r(x) = 2x."
      },
      {
        "number": 18,
        "title": "The pseudo-speed-up theorem (Blum)",
        "text": "The pseudo-speed-up theorem (Blum)"
      },
      {
        "number": 19,
        "title": "The speed-up theorem (blum)",
        "text": "The speed-up theorem (blum)"
      },
      {
        "number": 20,
        "title": "Slide 20",
        "text": ""
      },
      {
        "number": 21,
        "title": "2. Complexity classes",
        "text": "2. Complexity classes"
      },
      {
        "number": 22,
        "title": "Complexity classes",
        "text": "Complexity classes\nComplexity classes are the heart of complexity theory which is a central topic in theoretical computer science. A complexity class contains a set of problems that take a similar range of space and time to solve, for example \"all problems solvable in polynomial time with respect to input size,\" \"all problems solvable with exponential space with respect to input size,\" and so on."
      },
      {
        "number": 23,
        "title": "P class",
        "text": "P class\nP is widely recognized as a class of problems having an efficient solution or algorithm. So, if we have a problem that is in P, it means that We can compute a solution to this problem in an efficient manner. For example, if we have a computer, we can write down an algorithm or a code for this problem. That will produce an answer in a reasonable amount of time quit quickly.\nFor example, matrix multiplication or finding the minimum element in the array."
      },
      {
        "number": 24,
        "title": "NP\tclass",
        "text": "NP\tclass\nNp is widely recognized as a class of problems for which it might to be difficult to come up with the solution. So, we do not know how complex it is. I mean whatever knowledge that we have it doesn’t seem lightly that a solution can be computed. But if somebody gives us a solution, we can verify it efficiently.\nSo, NP is the class of problems whose solution can be verified in an efficient manner.\nFor example, Sudoku"
      },
      {
        "number": 25,
        "title": "The gap theorem (Borodin)",
        "text": "The gap theorem (Borodin)\nLet r be a total computable function such that r(x) >= x. Then there is a total computable function b such that"
      },
      {
        "number": 26,
        "title": "4. The elementary functions",
        "text": "4. The elementary functions"
      },
      {
        "number": 27,
        "title": "The elementary functions",
        "text": "The elementary functions\nIn this final section we introduce the class of elementary functions as an example of a class of computable functions that can be characterized very neatly in terms of the complexity classes corresponding to time of computation. The elementary functions form a natural and extensive subclass of the primitive recursive functions, as we shall see. They have been studied in some depth, and are of interest in their own right, quite apart from complexity theory."
      },
      {
        "number": 28,
        "title": "The elementary functions",
        "text": "The elementary functions"
      },
      {
        "number": 29,
        "title": "Roughly speaking      is the class of functions that can be obtained by iteration of the operations of ordinary arithmet",
        "text": "Roughly speaking      is the class of functions that can be obtained by iteration of the operations of ordinary arithmetic. It is clear that elementary functions are computable."
      },
      {
        "number": 30,
        "title": "Elementary functions and predicates :",
        "text": "Elementary functions and predicates :"
      },
      {
        "number": 31,
        "title": "Slide 31",
        "text": ""
      },
      {
        "number": 32,
        "title": "Slide 32",
        "text": ""
      },
      {
        "number": 33,
        "title": "Thanks 🌷",
        "text": "Thanks 🌷"
      }
    ],
    "sourceFiles": [
      "lectures/ch 12.pptx"
    ]
  }
];