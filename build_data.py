from pathlib import Path
import json
import re
from docx import Document
from pptx import Presentation


ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
DATA.mkdir(exist_ok=True)


def js_dump(name, value):
    (DATA / f"{name}.js").write_text(
        f"window.{name} = " + json.dumps(value, ensure_ascii=False, indent=2) + ";",
        encoding="utf-8",
    )


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def infer_chapter(text):
    patterns = [
        (r"\bURM\b|register|successor|transfer|jump|zero instruction|algorithm", 1),
        (r"substitution|recursion|minimalization|minimalisation", 2),
        (r"Church|post|markov|Turing machine|primitive recursive|Turing-computable", 3),
        (r"numbering|index|s-m-n|normal form|universal function|universal program|denumerable", 5),
        (r"partially decidable|Sturm|recursive language|decidability", 6),
        (r"r\.e\.|recursively enumerable|recursive set|diophantine|productive|creative|simple set", 7),
        (r"Peano|true statements|formal arithmetic|formal counterpart", 8),
        (r"complexity|resource|elementary function", 12),
        (r"partial function", 1),
    ]
    for pattern, chapter in patterns:
        if re.search(pattern, text, re.I):
            return chapter
    return None


def parse_bank_docx(path):
    document = Document(str(path))
    questions = []
    chapter = None
    current = None
    pending_answer = None
    for para in document.paragraphs:
        text = para.text.strip()
        if not text:
            continue
        chapter_match = re.match(r"(?i)CH\s*(\d+)", text)
        if chapter_match:
            chapter = int(chapter_match.group(1))
            continue
        question_match = re.match(r"(?i)^Q\s*(\d+)\.\s*(.*)$", text, re.S)
        if question_match:
            if current:
                questions.append(current)
            number = int(question_match.group(1))
            prompt = question_match.group(2).strip()
            current = {
                "id": f"bank-{chapter or 0}-{number}",
                "text": prompt,
                "choices": [],
                "correctAnswer": None,
                "explanation": "",
                "incorrectExplanations": {},
                "chapterId": chapter,
                "lectureId": chapter,
                "topicId": None,
                "slideNumber": None,
                "type": "mcq",
                "difficulty": "medium",
                "sourceFilename": path.name,
                "examYear": None,
                "appearances": 1,
                "verificationStatus": "needs_verification",
            }
            continue
        answer_match = re.match(r"(?i)^Answer\s*:\s*(.+)$", text)
        if answer_match and current:
            answer = answer_match.group(1).strip()
            current["correctAnswer"] = answer
            current["verificationStatus"] = "verified"
            current["explanation"] = f"The course bank identifies {answer} as the correct answer. Review the related chapter concepts and source wording before using this as an exam shortcut."
            for choice in current["choices"]:
                if choice["label"].upper() != answer.upper():
                    current["incorrectExplanations"][choice["label"]] = "This option does not match the answer recorded in the provided question bank."
            pending_answer = None
            continue
        if current and re.match(r"^[A-D]\)\s*", text):
            match = re.match(r"^([A-D])\)\s*(.*)$", text, re.S)
            if match:
                current["choices"].append({"label": match.group(1), "text": match.group(2).strip()})
            continue
    if current:
        questions.append(current)
    return questions


def parse_exam_pdfs():
    questions = []
    for filename in ("2014.pdf", "2015.pdf"):
        path = ROOT / "question bank" / filename
        import pymupdf
        doc = pymupdf.open(str(path))
        pages = [page.get_text() or "" for page in doc]
        full = "\n".join(pages)
        matches = list(re.finditer(r"(?m)^Question\s+(\d+)\s*$", full))
        year = re.search(r"(\d{4})", filename).group(1)
        for i, match in enumerate(matches):
            start = match.start()
            end = matches[i + 1].start() if i + 1 < len(matches) else len(full)
            block = full[start:end]
            number_match = re.match(r"Question\s+(\d+)", block)
            number = int(number_match.group(1))
            answer_match = re.search(r"\nAnswer\s+\d+\s*\n", block)
            if answer_match:
                question_text = block[len(f"Question {number}"):answer_match.start()].strip()
                answer_text = block[answer_match.end():].strip()
            else:
                question_text = block[len(f"Question {number}"):].strip()
                answer_text = None
            question_text = re.sub(r"\n{3,}", "\n\n", question_text).strip()
            answer_text = re.sub(r"\n{3,}", "\n\n", answer_text).strip() if answer_text else None
            chapter = infer_chapter(question_text)
            questions.append({
                "id": f"exam-{year}-{number}",
                "text": question_text,
                "choices": [],
                "correctAnswer": answer_text,
                "explanation": "The source exam PDF includes a worked answer/solution for this question." if answer_text else "A worked answer could not be extracted reliably.",
                "incorrectExplanations": {},
                "chapterId": chapter,
                "lectureId": chapter,
                "topicId": None,
                "slideNumber": None,
                "type": "problem",
                "difficulty": "hard",
                "sourceFilename": filename,
                "examYear": year,
                "appearances": 1,
                "verificationStatus": "verified" if answer_text else "needs_verification",
            })
    return questions


def add_manual_exams():
    questions = []
    mcq2023 = [
        ("________ is a mechanical rule, or automatic method, or program that is carried out by the black box for performing some mathematical operation.", ["Algorithm", "Parse tree", "Syntax"], 0),
        ("________ is Turing-computable if there is a Turing machine that computes it.", ["A partial function", "Post System", "Predicate"], 0),
        ("A ________ system consists of a finite alphabet, finite subset of E*, and finite set of productions.", ["Post", "Suffix", "Prefix"], 0),
        ("f: E* -> E* is ______ if G(f) is post-generable.", ["Post-computable", "Markov-computable", "None"], 1),
        ("Let f: E* -> E*. Then f is ______ if f is post-computable.", ["Markov-computable", "Reducible-computable", "None"], 0),
        ("________ is a common way of manufacturing new functions from old functions by substituting functions into other functions.", ["Recursion", "Substitution", "Minimalization"], 1),
        ("________ is a method of defining a function by specifying each of its values in terms of previously defined values.", ["Recursion", "Substitution", "Minimalization"], 0),
        ("We say that g is created from f by ______; test every natural number in order, stopping at the first value that makes f(x,y)=0.", ["Recursion", "Substitution", "Minimalization"], 2),
        ("A recursive language is also called:", ["Decidable", "Undecidable", "Both"], 0),
        ("Let M(x1,...,xn) be a decidable predicate. It is represented in:", ["Peano arithmetic", "Fibonacci", "Recursion"], 0),
        ("The set T of true statements of arithmetic is not recursive, so T is:", ["Decidable", "Undecidable", "False"], 1),
        ("If f is injective, then we are talking about ______ reducibility.", ["Onto", "One-one", "One-many"], 1),
        ("The response of the URM to the ______ instruction is to change Rn to 0.", ["Zero", "Successor", "Transfer"], 0),
        ("The response of the URM to the S(n) instruction is to increase Rn by 1.", ["Zero instruction", "Successor instruction", "Transfer instruction"], 1),
        ("________ instructions replace the contents of Rn by the number in Rm.", ["Jump", "Successor", "Transfer"], 2),
        ("________ is a finite device which performs operations on an infinite tape.", ["URM", "Turing machine", "Limited machine"], 1),
        ("A theoretical machine that manipulates symbols on a tape strip based on a table of rules is:", ["Turing machine", "Limited machine", "Pseudo code"], 0),
        ("With the Turing machine approach, natural complexity measures are:", ["Number of steps", "Amount of tape", "Time and space"], 2),
        ("In mathematics, a ______ from X to Y is a function f: X' -> Y for some subset X' of X.", ["Total function", "Partial function", "Predicate"], 1),
        ("h(x,0)=f(x); h(x,y+1)=g(x,y,h(x,y)) defines a:", ["Primitive relation", "Partial function", "Predicate"], 0),
    ]
    mcq2023_answers = [
        ("A", "An algorithm is an effective mechanical procedure. Computability theory asks which problems have such procedures.", "chapter 1/1.pptx, slides 3–4"),
        ("A", "Turing machines compute partial functions: they may be undefined on inputs where the machine never halts.", "chapter 3/3.pptx, slides 3 and 11"),
        ("A", "A Post system is defined by a finite alphabet, axioms, and finitely many productions.", "chapter 3/3.pptx, slide 10"),
        ("A", "A function is Post-computable exactly when its graph is Post-generable.", "chapter 3/3.pptx, slide 10"),
        ("A", "The lecture states that Markov-computability is equivalent to Post-computability.", "chapter 3/3.pptx, slide 10"),
        ("B", "Substitution (composition) builds new functions by applying computable functions as arguments to another computable function.", "chapter 2/2.pptx, slide 5"),
        ("A", "Recursion defines each value using an initial value and previously defined values.", "chapter 2/2.pptx, slide 8"),
        ("C", "Minimalization searches in order for the least y such that f(x,y)=0; this is the μ-operation.", "chapter 2/2.pptx, slide 12"),
        ("A", "A recursive language is decidable: membership has a total decision procedure.", "chapter 6/6.pptx, slide 3"),
        ("A", "A decidable predicate is represented by its corresponding formula in Peano arithmetic. The source materials identify Peano arithmetic as the formal theory, but do not provide an official key for this MCQ.", "chapter 8/8.pptx, slide 11; repeated in both final scans"),
        ("B", "A nonrecursive set is not decidable, since recursive sets are exactly those with computable characteristic functions.", "chapter 6/6.pptx, slide 3; premise stated in the exam"),
        ("B", "Injective reductions are one-one reductions: distinct inputs map to distinct outputs.", "Computability definition; repeated in the 2024 final, Q19"),
        ("A", "Z(n) sets register Rn to zero and leaves the other registers unchanged.", "chapter 1/1.pptx, URM instruction definitions"),
        ("B", "S(n) is the successor instruction and increments register Rn by one.", "chapter 1/1.pptx, URM instruction definitions"),
        ("C", "T(m,n) transfers the contents of Rm into Rn.", "chapter 1/1.pptx, URM instruction definitions"),
        ("B", "A Turing machine is a finite device operating on a tape that is infinite in both directions and divided into squares.", "chapter 3/3.pptx, Turing-machine definition"),
        ("A", "The tape-and-transition-rule description is the definition of a Turing machine.", "chapter 3/3.pptx, Turing-machine definition"),
        ("C", "The two standard measures are number of steps (time) and amount of tape used (space).", "lectures/ch 12.pptx, slide 13"),
        ("B", "A partial function is defined only on a subset of its stated input domain.", "chapter 1/1.pptx, slide 10"),
        ("A", "These equations define primitive recursion. The exam's option A says “Primitive relation,” apparently a typo for “Primitive recursion”; no option is worded exactly.", "chapter 2/2.pptx, slide 8; question bank (2).docx, Q13"),
    ]
    for i, (text, choices, correct_index) in enumerate(mcq2023, 1):
        correct_answer, explanation, evidence = mcq2023_answers[i - 1]
        incorrect_explanations = {
            chr(65 + j): f"{choice} does not fit the definition. {explanation}"
            for j, choice in enumerate(choices)
            if chr(65 + j) != correct_answer
        }
        questions.append({
            "id": f"exam-2023-mcq-{i}",
            "text": text,
            "choices": [{"label": chr(65 + j), "text": choice} for j, choice in enumerate(choices)],
            "correctAnswer": correct_answer,
            "explanation": explanation,
            "answerEvidence": evidence,
            "incorrectExplanations": incorrect_explanations,
            "chapterId": infer_chapter(text),
            "lectureId": infer_chapter(text),
            "topicId": None,
            "slideNumber": None,
            "type": "mcq",
            "difficulty": "medium",
            "sourceFilename": "Computability 2023 (2).pdf",
            "examYear": "2023",
            "examSectionNumber": 4,
            "examQuestionNumber": i,
            "appearances": 1,
            "verificationStatus": "verified_with_note" if i in (10, 20) else "verified",
        })

    problems2023 = [
        ("Q1(a)(i): Apply the production S1 b S2 aa S3 b -> S3 ab S1 to the string babaabbaab.", "Post systems"),
        ("Q1(a)(ii): Examine how the production aS1bS2 -> S2aS2a applies to the string abba.", "Post systems"),
        ("Q1(a)(iii): Examine how the production abS1baaS2 -> S2aaS2 applies to the string aabbbaaba.", "Post systems"),
        ("Q1(b): Show that b(x)=2x is computable by substitution.", "Substitution"),
        ("Q1(c): Let f(x,y)=x+y; find f(5,4) using recursion.", "Recursion"),
        ("Q2: Trace the URM program J(1,2,6); S(2); S(3); J(1,2,6); J(1,1,2); T(3,1) with initial configuration (9,7,0,0,0).", "URM tracing"),
        ("Q3(a): Convert the C++ for-loop for(r=0;r<n;r++) { for_body } into equivalent URM code.", "URM programming"),
        ("Q3(b): Convert the C++ conditional if(x==y){if_body}else{else_body} into equivalent URM code.", "URM programming"),
        ("Q2(c): Show that f(x)=x/2 for even x and is undefined for odd x is URM-computable.", "URM computation"),
        ("Q3(a)(i): Define partially decidable predicates.", "Decidability"),
        ("Q3(a)(ii): State Sturm's theorem.", "Formal systems"),
        ("Q3(a)(iii): Define a universal program.", "Numbering"),
        ("Q3(a)(iv): Define the universal function.", "Numbering"),
        ("Q3(b)(i): Define a denumerable set.", "Set theory"),
        ("Q3(b)(ii): Define an enumeration.", "Set theory"),
        ("Q3(b)(iii): Define an effectively denumerable set.", "Set theory"),
        ("Q3(b)(iv): Define a partial recursive function (Godel-Kleene).", "Partial recursive functions"),
        ("Q3(b)(v): Define a primitive recursive function.", "Primitive recursion"),
        ("Q3(c): Let P have instructions T(1,3), S(4), Z(6). Find gamma(P).", "Program numbering"),
    ]
    solutions2023 = [
        ("Valid substitutions (S1,S2,S3) and outputs include ('', 'ab', 'bbaa') -> bbaaab; ('', 'abaabb', '') -> ab; ('ba', '', 'bbaa') -> bbaaabba; ('ba', 'aabb', '') -> abba; ('babaa', 'b', '') -> abbabaa; and ('babaab', '', '') -> abbabaab. Each substitution matches the full input against S1 b S2 aa S3 b; output is S3 ab S1.", "chapter 3/3.pptx, slide 10 (Post production form)"),
        ("Two valid applications to abba are: S1='', S2='ba', yielding baabaa; and S1='b', S2='a', yielding aaaa. Substitute into S2 a S2 a.", "chapter 3/3.pptx, slide 10 (Post production form)"),
        ("The matching decomposition is S1='b', S2='ba': ab + b + baa + ba = aabbbaaba. The result S2 aa S2 is baaa ba, i.e. baaaba.", "chapter 3/3.pptx, slide 10 (Post production form)"),
        ("Let plus(u,v)=u+v and I(x)=x. Then h(x)=plus(I(x),I(x))=x+x=2x. Since identity, addition, and substitution are computable, h is computable.", "chapter 2/2.pptx, slide 5; question bank/2014.pdf, Question 1"),
        ("Using h(5,0)=5 and h(5,y+1)=h(5,y)+1: h(5,1)=6, h(5,2)=7, h(5,3)=8, h(5,4)=9.", "chapter 2/2.pptx, slide 8; question bank/2014.pdf, Question 1"),
        ("I1 compares R1,R2; unequal falls through. Trace: I1 (9,7,0) -> I2 (9,8,0) -> I3 (9,8,1) -> I4 (9,8,1) -> I5; J(1,1,2) jumps unconditionally to I2 -> (9,9,1) -> I3 (9,9,2) -> I4 jumps to I6 -> T(3,1) gives (2,9,2). The program halts with output 2 in R1.", "question bank/2015.pdf, Question 4(b), page 10; chapter 1/1.pptx, URM instructions"),
        ("URM loop schema: initialize Rr with Z(r); at label TEST use J(r,n,EXIT) to leave when r=n; place the URM translation of for_body next; increment with S(r); jump back using J(1,1,TEST), which is unconditional. The source leaves for_body abstract, so its instruction block must be supplied to obtain a concrete program.", "chapter 1/1.pptx, URM instruction definitions; question bank/2014.pdf, Question 2"),
        ("URM branch schema: at TEST use J(x,y,THEN). If unequal, execute the else_body and jump unconditionally to EXIT with J(1,1,EXIT); at THEN execute if_body, then continue at EXIT. The two bodies are placeholders in the exam, so their exact instruction sequences depend on the code being translated.", "chapter 1/1.pptx, URM jump-instruction definition"),
        ("Use R1=x, R2=2k, R3=k, initially (x,0,0): I1 J(1,2,6); I2 S(3); I3 S(2); I4 S(2); I5 J(1,1,1); I6 T(3,1). Each pass tests x=2k. Equality copies k to R1 and halts; for odd x the test never succeeds, so the computation diverges.", "question bank/2014.pdf, Question 2(a)(ii), pages 4–5"),
        ("A predicate is partially decidable when its characteristic function is partial computable: it halts with the affirmative value for members, while it may diverge for nonmembers. Equivalently, its set is recursively enumerable.", "chapter 6/6.pptx, slides 5 and 11"),
        ("Sturm's theorem counts the distinct real roots of a polynomial in an interval by the difference in sign variations of its Sturm sequence at the endpoints (provided the endpoints are not roots). Standard sequence: p0=p, p1=p', then successive negative remainders. The lecture slide appears to print p0=1; that is a typo for p0=p.", "chapter 6/6.pptx, slide 14"),
        ("A universal program takes a program index e and input x, then simulates program Pe on x; if Pe(x) halts, it returns the same output. It is a program computing the universal function.", "chapter 5/5.pptx, slides 3–5"),
        ("The universal function is ψU(e,x)=φe(x): it evaluates the partial function indexed by e on input x. For n-ary functions, ψU(n)(e,x1,...,xn)=φe(n)(x1,...,xn).", "chapter 5/5.pptx, slides 3–5"),
        ("A set is denumerable when there is a bijection between it and N (for an infinite denumerable set).", "chapter 4/4.pptx, slide 3"),
        ("An enumeration of a set is a sequence/listing of its elements; equivalently, a surjective map from N onto that set (allowing repetitions).", "chapter 4/4.pptx, slides 3–6"),
        ("A set is effectively denumerable when it has an effective computable enumeration; its elements can be generated by a total computable function whose range is the set.", "chapter 4/4.pptx, slides 4–6; chapter 7/7.pptx, slide 5"),
        ("The partial recursive functions are the smallest class containing zero, successor, and projection functions and closed under substitution, recursion, and unbounded minimalization. Unbounded minimalization may diverge, so these functions can be partial.", "chapter 3/3.pptx, slide 4; chapter 2/2.pptx, slide 12"),
        ("The primitive recursive functions are the smallest class containing zero, successor, and projections and closed under substitution and primitive recursion. These operations always terminate, so every primitive recursive function is total.", "chapter 3/3.pptx, slide 4; chapter 2/2.pptx, slide 8"),
        ("Using the course's coding: β(T(1,3))=18, β(S(4))=13, β(Z(6))=20. Thus γ(P)=τ(18,13,20)=2^18+2^32+2^53−1=9007203549970431.", "question bank/2014.pdf, Question 3(a)(i), page 7; question bank/2015.pdf, Question 3(a)(i), page 6"),
    ]
    for i, (text, topic) in enumerate(problems2023, 1):
        chapter = infer_chapter(text)
        solution, evidence = solutions2023[i - 1]
        questions.append({
            "id": f"exam-2023-problem-{i}",
            "text": text,
            "choices": [],
            "correctAnswer": solution,
            "explanation": solution,
            "answerEvidence": evidence,
            "incorrectExplanations": {},
            "chapterId": chapter,
            "lectureId": chapter,
            "topicId": topic,
            "slideNumber": None,
            "type": "problem",
            "difficulty": "hard",
            "sourceFilename": "Computability 2023 (2).pdf",
            "examYear": "2023",
            "examSectionNumber": 1 if i <= 5 else 2 if i <= 9 else 3,
            "examPartOrder": i,
            "appearances": 1,
            "verificationStatus": "verified",
        })

    mcq2024 = [
        ("In URM, the successor instruction increases the contained number in Rn by 1.", ["Jump", "Successor", "Transfer", "Zero"], "B"),
        ("In URM, an instruction replaces the contents of some register by the content of another one.", ["Transfer", "Successor", "Jump", "Zero"], "A"),
        ("Having a decision before execution is called:", ["Guaranteed", "Excitement", "Arranging", "Decidability"], "D"),
        ("________ is a mechanical rule, or automatic method, or program that carries out a mathematical operation.", ["Algorithm", "Parse tree", "Syntax", "Unknown"], "A"),
        ("If predicate M(x,y) is partially decidable, then predicate exists y M(x,y) is:", ["Decidable", "Undecidable", "Partially decidable", "Unknown"], "C"),
        ("Every partially decidable predicate is:", ["Omega-consistent", "Not omega-consistent", "Diophantine", "Not diophantine"], "C"),
        ("All indices x for which the computation φx(x) is undefined (x ∉ Wx) form a set that is:", ["Partially decidable", "Not partially decidable", "Not decidable", "Decidable"], "B"),
        ("A set that is an extent of a partially decidable predicate is called:", ["Recursive", "Recursively enumerable", "Productive", "Simple"], "B"),
        ("________ is Turing-computable if there is a Turing machine that computes it.", ["A partial function", "Post system", "Predicate", "Unknown"], "A"),
        ("A Post system consists of a finite alphabet, a finite subset of E*, and a finite set of productions.", ["Post", "Suffix", "Prefix", "Unknown"], "A"),
        ("If f: E* -> E* is G(f) post-generable, then f is:", ["Post-computable", "Markov-computable", "None", "Unknown"], "B"),
        ("Let f: E* -> E*. If f is post-computable, then f is:", ["Markov-computable", "Reducible-computable", "None", "Unknown"], "A"),
        ("________ is a common way of manufacturing new functions from old ones.", ["Recursion", "Substitution", "Minimalization", "Unknown"], "B"),
        ("A method of defining a function by specifying its value in terms of previously defined values is:", ["Recursion", "Substitution", "Minimalization", "Unknown"], "A"),
        ("A recursive language is also called:", ["Decidable", "Undecidable", "Both", "Unknown"], "A"),
        ("The set T of true statements of arithmetic is not recursive, so T is:", ["Decidable", "Undecidable", "Both", "Unknown"], "B"),
        ("Let M(x1,...,xn) be a decidable predicate, and let σ(x1,...,xn) be its formal counterpart. M is represented in:", ["Peano arithmetic", "Fibonacci", "Recursion", "Unknown"], "A"),
        ("The set T of true statements of arithmetic is not recursive.", ["Decidable", "Undecidable", "False", "Unknown"], "B"),
        ("If f is injective, then we are talking about:", ["Onto", "One-one", "One-many", "Unknown"], "B"),
        ("The URM response of ______ instruction changes Rn to 0.", ["Zero", "Successor", "Transfer", "Unknown"], "A"),
        ("The URM response to S(n) is to increase Rn by 1.", ["Zero", "Successor", "Transfer", "Unknown"], "B"),
        ("The ______ instruction replaces Rn by the contents of Rm.", ["Jump", "Successor", "Transfer", "Unknown"], "C"),
        ("________ is a finite device that performs operations on a tape divided into squares.", ["URM", "Turing machine", "Limited machine", "Unknown"], "B"),
        ("________ is a theoretical machine that manipulates symbols on a tape strip.", ["Turing machine", "Limited machine", "Pseudo code", "Unknown"], "A"),
        ("Natural complexity measures in the Turing-machine approach are:", ["Number of steps", "Amount of tape", "Time and space", "Unknown"], "C"),
        ("In mathematics, a ______ from X to Y is a function f: X' -> Y.", ["Total function", "Partial function", "Predicate", "Unknown"], "B"),
        ("h(x,0)=f(x), h(x,y+1)=g(x,y,h(x,y)) is called:", ["Primitive relation", "Partial function", "Predicate", "Unknown"], "A"),
    ]
    mcq2024_answer_data = {
        1: ("B", "S(n) is the URM successor instruction; it increments Rn by one.", "chapter 1/1.pptx, URM instruction definitions"),
        2: ("A", "The transfer instruction T(m,n) replaces Rn with the contents of Rm.", "chapter 1/1.pptx, URM instruction definitions"),
        3: ("D", "The lecture defines decidability as having a decision procedure before execution.", "chapter 6/6.pptx, slide 3"),
        4: ("A", "An algorithm is a mechanical rule or effective procedure for carrying out a mathematical operation.", "chapter 1/1.pptx, slide 4"),
        5: ("C", "Existential quantification preserves partial decidability: dovetail the searches for witnesses y.", "chapter 6/6.pptx, slides 5 and 12"),
        6: ("C", "A partially decidable predicate defines an r.e. set, and the course's stated Matiyasevich theorem says every r.e. set is Diophantine.", "chapter 6/6.pptx, slide 5; chapter 7/7.pptx, slides 5–7"),
        7: ("B", "The set is the complement of K={x:φx(x) halts}. K is r.e. but undecidable; if its complement were also r.e., K would be decidable. Thus it is not partially decidable (and hence also not decidable). Both B and C state true facts, so either should receive credit.", "chapter 6/6.pptx, slides 5–7; chapter 7/7.pptx, slide 5"),
        8: ("B", "A set whose membership predicate is partially decidable is recursively enumerable.", "chapter 6/6.pptx, slide 5; chapter 7/7.pptx, slide 5"),
        9: ("A", "A Turing machine computes a partial function; it may diverge on inputs outside the function's domain.", "chapter 3/3.pptx, slides 3 and 11"),
        10: ("A", "The described finite alphabet, axioms, and production rules define a Post system.", "chapter 3/3.pptx, slide 10"),
        11: ("A", "A function is Post-computable when its graph is Post-generable.", "chapter 3/3.pptx, slide 10"),
        12: ("A", "The lecture states that Markov-computability is equivalent to Post-computability.", "chapter 3/3.pptx, slide 10"),
        13: ("B", "Substitution (composition) constructs a new function by using outputs of existing functions as arguments.", "chapter 2/2.pptx, slide 5"),
        14: ("A", "Recursion defines values from a base case and previously defined values.", "chapter 2/2.pptx, slide 8"),
        15: ("A", "A recursive language is decidable; its membership predicate has a total decision procedure.", "chapter 6/6.pptx, slide 3"),
        16: ("B", "The premise says T is not recursive; recursive sets are exactly decidable sets, so T is undecidable.", "chapter 6/6.pptx, slide 3; premise stated in the exam"),
        17: ("A", "A decidable predicate is represented by its corresponding formula in Peano arithmetic. The source materials identify Peano arithmetic as the formal theory, but do not provide an official key for this MCQ.", "chapter 8/8.pptx, slide 11; repeated in both final scans"),
        18: ("B", "The true statements of arithmetic form a nonrecursive set, hence an undecidable set.", "chapter 6/6.pptx, slide 3; premise stated in the exam"),
        19: ("B", "Injectivity is the one-one property, hence one-one reducibility.", "Computability definition; repeated in the 2023 final, Q4"),
        20: ("A", "Z(n) changes Rn to zero while leaving all other registers unchanged.", "chapter 1/1.pptx, URM instruction definitions"),
        21: ("B", "S(n) increments Rn by one.", "chapter 1/1.pptx, URM instruction definitions"),
        22: ("C", "T(m,n) replaces Rn with the value held in Rm.", "chapter 1/1.pptx, URM instruction definitions"),
        23: ("B", "The described finite control and tape machine is a Turing machine.", "chapter 3/3.pptx, Turing-machine definition"),
        24: ("A", "A Turing machine is the theoretical tape-and-rules machine described.", "chapter 3/3.pptx, Turing-machine definition"),
        25: ("C", "The two measures are time (number of steps) and space (tape used).", "lectures/ch 12.pptx, slide 13"),
        26: ("B", "A partial function is defined on only a subset of its input domain.", "chapter 1/1.pptx, slide 10"),
        27: ("A", "These equations define primitive recursion. The printed option says “Primitive relation,” apparently a typo; no option is worded exactly.", "chapter 2/2.pptx, slide 8; question bank (2).docx, Q13"),
    }
    for i, (text, choices, _source_key) in enumerate(mcq2024, 1):
        answer, explanation, evidence = mcq2024_answer_data[i]
        stable_id = {
            17: "exam-2024-mcq-peano-representation",
            19: "exam-2024-mcq-17",
            20: "exam-2024-mcq-19",
            21: "exam-2024-mcq-20",
            22: "exam-2024-mcq-21",
            23: "exam-2024-mcq-22",
            24: "exam-2024-mcq-23",
            25: "exam-2024-mcq-24",
            26: "exam-2024-mcq-25",
            27: "exam-2024-mcq-26",
        }.get(i, f"exam-2024-mcq-{i}")
        accepted_answers = ["B", "C"] if i == 7 else [answer]
        incorrect_explanations = {
            chr(65 + j): f"{choice} does not fit the definition. {explanation}"
            for j, choice in enumerate(choices)
            if chr(65 + j) not in accepted_answers
        }
        questions.append({
            "id": stable_id,
            "text": text,
            "choices": [{"label": chr(65 + j), "text": choice} for j, choice in enumerate(choices)],
            "correctAnswer": answer,
            "acceptedAnswers": accepted_answers,
            "explanation": explanation,
            "answerEvidence": evidence,
            "incorrectExplanations": incorrect_explanations,
            "chapterId": infer_chapter(text),
            "lectureId": infer_chapter(text),
            "topicId": None,
            "slideNumber": None,
            "type": "mcq",
            "difficulty": "medium",
            "sourceFilename": "Computability-2024 (2).pdf",
            "examYear": "2024",
            "examSectionNumber": 4,
            "appearances": 1,
            "verificationStatus": "verified_with_note" if i in (7, 17, 27) else "verified",
            "examQuestionNumber": i,
        })

    problems2024 = [
        ("Q1(a)(i): Apply the production S1 b S2 aa S3 b -> S3 ab S1 to the string babaabbaab.", "Post-system production application"),
        ("Q1(a)(ii): Apply the production ab S1 baa S2 -> S2 aa S2 to the string aabbbaaba.", "Post-system production application"),
        ("Q1(b): Show that h(x)=2x is computable by substitution.", "Substitution"),
        ("Q1(c): Let f(x,y)=x+y; find f(5,4) using recursion.", "Recursion"),
        ("Q2(a): Consider URM program I1=J(1,2,6), I2=S(2), I3=S(3), I4=J(1,2,6), I5=J(1,1,2), I6=T(3,1). Trace initial configuration (9,7,0,0,0) and draw a flow diagram.", "URM tracing"),
        ("Q2(b): Show that f(x)=x/2 for even x and undefined for odd x is URM-computable.", "URM computation"),
        ("Q3(a)(i): Define partially decidable predicates.", "Decidability"),
        ("Q3(a)(ii): State Sturm's theorem.", "Decidability"),
        ("Q3(a)(iii): Define a universal program.", "Numbering"),
        ("Q3(a)(iv): Define the universal function.", "Numbering"),
        ("Q3(b)(i): Define a denumerable set.", "Set theory"),
        ("Q3(b)(ii): Define an effectively denumerable set.", "Set theory"),
        ("Q3(b)(iii): Define a partial recursive function (Godel-Kleene).", "Computability"),
        ("Q3(b)(iv): Define a primitive recursive function.", "Primitive recursion"),
        ("Q3(c): Let P = T(1,3), S(4), Z(6). Find gamma(P).", "Program numbering"),
    ]
    solution_indexes2024 = [0, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18]
    for i, (text, topic) in enumerate(problems2024, 1):
        chapter = infer_chapter(text)
        solution, evidence = solutions2023[solution_indexes2024[i - 1]]
        questions.append({
            "id": f"exam-2024-problem-{i}",
            "text": text,
            "choices": [],
            "correctAnswer": solution,
            "explanation": solution,
            "answerEvidence": evidence,
            "incorrectExplanations": {},
            "chapterId": chapter,
            "lectureId": chapter,
            "topicId": topic,
            "slideNumber": None,
            "type": "problem",
            "difficulty": "hard",
            "sourceFilename": "Computability-2024 (2).pdf",
            "examYear": "2024",
            "examSectionNumber": 1 if i <= 4 else 2 if i <= 6 else 3,
            "examPartOrder": i,
            "appearances": 1,
            "verificationStatus": "verified",
        })
    return questions


def build_lectures():
    chapter_names = {
        1: "Algorithms and URM",
        2: "Generating Computable Functions",
        3: "Other Approaches to Computability",
        4: "Numbering Computable Functions",
        5: "Universal Programs and Normal Form",
        6: "Decidability and Undecidability",
        7: "Recursive and Recursively Enumerable Sets",
        8: "Arithmetic and Gödel's Incompleteness Theorem",
        9: "Reducibility and Degrees",
        10: "Recursive Operators and the Recursion Theorem",
        12: "Complexity of Computation",
    }
    quick_revisions = {
        1: {
            "summary": "Computability asks which mathematical problems can be solved by an effective algorithm; URMs provide a precise register-machine model.",
            "notes": [
                "Computability theory asks which problems have an effective algorithm; an algorithm is a mechanical, finite procedure that transforms inputs into outputs.",
                "A URM is an idealized machine with infinitely many registers R1,R2,..., each holding a natural number.",
                "The four URM instructions are zero, successor, transfer, and conditional jump; programs are finite sequences of instructions.",
                "A jump compares two registers: equality transfers control to the target instruction; inequality continues to the next instruction.",
                "J(m,m,q) is unconditional because a register always equals itself.",
                "A configuration records the register contents and the next instruction, so tracing a program means updating both.",
                "A URM computes a partial function: it halts with the output in R1 on inputs in the function's domain, and may diverge elsewhere.",
                "A predicate is decidable exactly when its characteristic function is computable and returns 1 for true and 0 for false.",
            ],
            "rules": [
                "Z(n): set Rn to 0; S(n): increment Rn; T(m,n): copy Rm into Rn.",
                "J(m,n,q): jump to instruction q when Rm=Rn, otherwise continue; J(m,m,q) is unconditional.",
                "A computation that never halts represents an undefined function value.",
            ],
            "sourceSlides": "Slides 3-14",
        },
        2: {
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
                "URM translations of loops and conditionals use jumps for tests, successor instructions for increments, and unconditional jumps for back-edges.",
            ],
            "rules": [
                "Primitive recursion: h(x,0)=f(x); h(x,y+1)=g(x,y,h(x,y)).",
                "Unbounded minimization: mu y[f(x,y)=0] is the least y making the condition true; it can define a partial function.",
                "Characteristic functions: not M = 1-CM; M and Q = CM*CQ; M or Q = max(CM,CQ).",
                "A standard-form program of length s has jump targets at most s+1; when appending another program, add s to its jump targets.",
            ],
            "sourceSlides": "Slides 3-14",
        },
        3: {
            "summary": "Several formal models capture the same effectively computable functions, despite using different machine or symbolic rules.",
            "notes": [
                "The fundamental result is that URM, Gödel-Kleene, Turing, Post, and Markov approaches give the same class of effectively computable functions.",
                "Primitive-recursive functions start from zero, successor, and projections and are closed under substitution and primitive recursion.",
                "Partial-recursive functions add unbounded minimization; they may be undefined when the search never succeeds.",
                "A Turing machine has finite control and a tape of squares; it can write/erase symbols, move its head, and change state.",
                "A machine computation proceeds one transition at a time and halts when it reaches a halting state.",
                "A Post system uses a finite alphabet, axioms, and production rules to transform strings.",
                "Post-computability is defined through generation of the graph of a string function; the lecture states it is equivalent to Markov-computability.",
                "Church's thesis identifies intuitive effective computation with formal computability; it is a thesis, not a proved mathematical theorem.",
            ],
            "rules": [
                "f is Post-computable iff its graph G(f) is Post-generable.",
                "The lecture states Markov-computability iff Post-computability.",
            ],
            "sourceSlides": "Slides 3-11",
        },
        4: {
            "summary": "Numbering assigns effective natural-number codes to instructions, programs, and computable functions.",
            "notes": [
                "Denumerable means there is a bijection with N; enumerable means there is a surjection from N onto the set.",
                "Effectively denumerable means the enumeration or coding can be generated effectively, not merely that a mathematical listing exists.",
                "A pairing function and its computable projections encode/decode tuples of natural numbers.",
                "The course assigns beta-codes to URM instructions and combines instruction codes into a gamma-code for a whole program.",
                "A program index e identifies a partial computable function phi_e; the numbering lets us reason about programs as numerical inputs.",
                "The diagonal method constructs a total function that differs from the e-th partial computable function on input e, so the new function is not computable.",
                "The s-m-n (parameterization) theorem compiles fixed parameters into a program index using a total computable function.",
                "Encoding exercises require both directions: compute a program's code, or decode a code into its instruction sequence.",
            ],
            "rules": [
                "For instruction codes a1,...,ak, the lecture's program code is gamma(P)=2^a1 + 2^(a1+a2+1) + ... + 2^(a1+...+ak+k-1) - 1.",
                "When decoding or encoding, follow the course's beta instruction-coding convention before applying the program-code formula.",
            ],
            "sourceSlides": "Slides 3-15",
        },
        5: {
            "summary": "A universal program simulates any indexed program; Kleene's normal form expresses halting as a decidable search.",
            "notes": [
                "The universal function evaluates any indexed program: psi(e,x)=phi_e(x), with the input arity understood from the numbering.",
                "A universal program decodes e, reconstructs the program, and simulates its instructions step by step.",
                "The simulation tracks the current register configuration, next instruction, and number of steps; these can be encoded as natural numbers.",
                "The universal program returns the simulated program's R1 value if that program halts; otherwise the universal computation also diverges.",
                "Kleene's normal form replaces the question 'does this computation halt?' with a search for a witness accepted by a decidable predicate.",
                "The normal-form output function U is total; the partial behavior is captured by whether a least witness exists.",
                "W_e is the domain of phi_e, so membership in W_e is recognizable by running program e and waiting for it to halt.",
                "The lecture applies universal programs to combining functions and forming unions of r.e. sets.",
            ],
            "rules": [
                "There are a decidable predicate T(e,x,z) and total computable U with phi_e(x) defined iff exists z T(e,x,z).",
                "When defined, phi_e(x)=U(mu z T(e,x,z)); the least successful witness encodes the halting computation.",
            ],
            "sourceSlides": "Slides 3-11",
        },
        6: {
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
                "Sturm's theorem gives an effective way to count distinct real roots of a polynomial in an interval.",
            ],
            "rules": [
                "M is partially decidable iff its set is the domain of a partial computable function; equivalently, M(x) iff exists y R(x,y) for a decidable R.",
                "For Sturm's sequence use p0=p, p1=p', then successive negative remainders; roots in (a,b) equal V(a)-V(b) when endpoints are not roots.",
                "The source slide appears to print p0=1; that is a typo for p0=p.",
            ],
            "sourceSlides": "Slides 3-14",
        },
        7: {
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
                "A set is recursive iff both it and its complement are r.e.",
            ],
            "rules": [
                "For a nonempty r.e. set, effective enumeration means A={h(0),h(1),...} for a total computable h.",
                "A Diophantine definition has the form x in A iff exists y1,...,yn such that p(x,y1,...,yn)=0 for an integer polynomial p.",
                "For a simple set, the complement contains no infinite r.e. subset; the slide's wording that A itself contains none is inconsistent.",
            ],
            "sourceSlides": "Slides 3-11",
        },
        8: {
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
                "Keep truth distinct from provability: a sentence can be true in the standard natural numbers without being provable in a given formal system.",
            ],
            "rules": [
                "A decidable predicate can be represented by a formula in the arithmetic language.",
                "The incompleteness conclusion requires the stated consistency and effective (recursive-axiom) assumptions.",
            ],
            "sourceSlides": "Slides 3-15",
        },
        9: {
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
                "URMO adds an oracle instruction to the ordinary URM; the deck also covers relativized s-m-n and Turing degrees.",
            ],
            "rules": [
                "A <=m B iff there is a total computable f such that x in A iff f(x) in B.",
                "A <=T B means membership in A can be decided by a computation allowed to query an oracle for B.",
                "URMO adds an oracle instruction O(n) to the ordinary URM.",
            ],
            "sourceSlides": "Slides 3-16",
        },
        10: {
            "summary": "The final computability lecture studies effective transformations of functions and programs, centered on Kleene's recursion theorem.",
            "notes": [
                "The deck's four blocks are recursive operators, effective operations on computable functions, Kleene's first recursion theorem, and programming-language semantics.",
                "A recursive operator acts on functions; the lecture studies when such operations preserve or effectively transform computability.",
                "Effective operations on computable functions concern constructing new computable behavior from existing functions.",
                "Kleene's first recursion theorem gives a fixed point for an effective transformation of program indices, enabling self-reference in program behavior.",
                "A fixed-point application starts by expressing the desired program transformation as a computable map F on indices.",
                "The final slides connect the theorem to programming-language semantics and recursive program definitions.",
                "The extracted slide text contains section headings but not the theorem's displayed formulas or worked proof; use the original slides for those details.",
            ],
            "rules": [
                "Fixed-point form: for a total computable index transformation F, some e satisfies phi_e = phi_F(e).",
                "When applying the theorem, identify the computable transformation F first, then use the fixed-point index e.",
            ],
            "sourceSlides": "Slides 2-18",
        },
        12: {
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
                "Elementary functions are computable and form a natural subclass of the primitive-recursive functions, built by iterating ordinary arithmetic operations.",
            ],
            "rules": [
                "Keep the measure explicit: time counts computation steps; space counts tape cells used.",
                "Compare resource use as a function of input size; the lecture's P/NP descriptions are informal complexity-class summaries.",
            ],
            "sourceSlides": "Slides 2-30",
        },
    }
    lectures = []
    for chapter in (1, 2, 3, 4, 5, 6, 7, 8, 9):
        ppt = ROOT / f"chapter {chapter}" / f"{chapter}.pptx"
        slides = []
        if ppt.exists():
            prs = Presentation(str(ppt))
            for index, slide in enumerate(prs.slides, 1):
                parts = [shape.text.strip() for shape in slide.shapes if hasattr(shape, "text") and shape.text.strip()]
                slides.append({"number": index, "title": parts[0][:120] if parts else f"Slide {index}", "text": "\n".join(parts)})
        lectures.append({
            "id": chapter,
            "number": chapter,
            "title": chapter_names[chapter],
            "summary": slides[0]["text"][:1000] if slides else "Lecture file not available.",
            "quickRevision": quick_revisions[chapter],
            "topics": slides,
            "sourceFiles": [ppt.relative_to(ROOT).as_posix()] if ppt.exists() else [],
        })
    for chapter in (10, 12):
        ppt = ROOT / "lectures" / f"ch {chapter}.pptx"
        slides = []
        if ppt.exists():
            prs = Presentation(str(ppt))
            for index, slide in enumerate(prs.slides, 1):
                parts = [shape.text.strip() for shape in slide.shapes if hasattr(shape, "text") and shape.text.strip()]
                slides.append({"number": index, "title": parts[0][:120] if parts else f"Slide {index}", "text": "\n".join(parts)})
        lectures.append({
            "id": chapter,
            "number": chapter,
            "title": chapter_names[chapter],
            "summary": slides[0]["text"][:1000] if slides else "Lecture file not available.",
            "quickRevision": quick_revisions[chapter],
            "topics": slides,
            "sourceFiles": [ppt.relative_to(ROOT).as_posix()] if ppt.exists() else [],
        })
    return lectures


def main():
    bank = parse_bank_docx(ROOT / "question bank" / "question bank (2).docx")
    exams = parse_exam_pdfs() + add_manual_exams()
    questions = bank + exams

    counts = {}
    normalized = {}
    for question in questions:
        key = re.sub(r"\W+", " ", question["text"].lower()).strip()
        if key:
            if key in normalized:
                normalized[key]["appearances"] += 1
                normalized[key]["sources"].add(question["sourceFilename"])
                question["appearances"] = normalized[key]["appearances"]
                question["repeatedWith"] = list(normalized[key]["sources"])
            else:
                normalized[key] = {"appearances": 1, "sources": {question["sourceFilename"]}}
                question["repeatedWith"] = [question["sourceFilename"]]

    lectures = build_lectures()
    js_dump("lectureData", lectures)
    js_dump("questionData", questions)

    coverage = {
        "processedLectureFiles": [
            {"path": f"chapter {i}/{i}.pptx", "status": "processed"} for i in range(1, 10)
        ] + [
            {"path": "lectures/ch 10.pptx", "status": "processed"},
            {"path": "lectures/ch 12.pptx", "status": "processed"},
            {"path": "chapter 11", "status": "missing"},
        ],
        "examFiles": [
            {"path": "question bank/2014.pdf", "status": "processed"},
            {"path": "question bank/2015.pdf", "status": "processed"},
            {"path": "question bank/Computability 2023 (2).pdf", "status": "processed"},
            {"path": "question bank/Computability-2024 (2).pdf", "status": "scanned_visual_text_extracted"},
        ],
        "bankFiles": [{"path": "question bank/question bank (2).docx", "status": "processed"}],
        "questionCount": len(questions),
        "questionBankCount": len(bank),
        "examQuestionCount": len(exams),
        "uniqueQuestionCount": len(normalized),
        "repeatedQuestionCount": sum(1 for item in normalized.values() if item["appearances"] > 1),
        "verifiedAnswerCount": sum(q["verificationStatus"].startswith("verified") for q in questions),
        "verifiedWithNoteCount": sum(q["verificationStatus"] == "verified_with_note" for q in questions),
        "needsVerificationCount": sum(q["verificationStatus"] == "needs_verification" for q in questions),
        "mappedCount": sum(q["chapterId"] is not None for q in questions),
        "unmappedCount": sum(q["chapterId"] is None for q in questions),
    }
    js_dump("coverageData", coverage)
    print(json.dumps({"questions": len(questions), "bank": len(bank), "exams": len(exams), "lectures": len(lectures), "coverage": coverage}, indent=2))


if __name__ == "__main__":
    main()
