# Cs Pre-Master Revision — Computability Study Platform

A browser-based study platform for reviewing Computability Theory course material, practicing questions, and working through 2023 and 2024 final-exam simulations.

The website combines the provided lectures, question bank, and final-exam files in one interface. It is designed for local study and static hosting; no backend or account is required.

## Created by

**Amera Mahmoud**

- [LinkedIn](https://www.linkedin.com/in/amera-elbassal-50b984272?utm_source=share_via&utm_content=profile&utm_medium=member_ios)
- [GitHub](https://github.com/Ameramahmoud22)
- [Portfolio](https://ameramahmoud22.github.io/amera_portfilio/)

## What the website provides

### Lecture revision
- Organized lecture pages for the available course decks.
- Short whole-lecture summaries.
- “Whole-lecture revision points” covering the most important definitions, concepts, distinctions, and ideas.
- Separate rules and formula points for definitions and procedures that should be memorized.
- Source slide references and access to the original slide text.
- Links to related questions from the extracted question bank and exams.

### Question bank
- Search questions by text, source, lecture/chapter, or topic.
- Filter questions by chapter, type, and source file.
- Practice MCQs with immediate correct/incorrect feedback.
- Review explanations and source evidence.
- Reveal source solutions for written/theory questions.

### Final-exam simulations
- Exam simulations for the available 2014, 2015, 2023, and 2024 sources.
- Exam-mode navigation and submission.
- Timed-exam interface.
- Submitted-answer results with scored/unanswered and written-solution feedback.

### Practice and progress
- Random, chapter, exam, incorrect-answer, unanswered, and repeated-question practice.
- Local attempt history in browser storage.
- Dashboard with recent activity and overall progress.
- Weak and strong chapter analysis.
- Light and dark themes.

### Coverage and traceability
- A report showing processed source files and extracted content.
- Question, source, mapping, and answer verification counts.
- Source references for exam answers and lecture revision points.

## Exam-answer status

The 2023 and 2024 exam answers were reviewed against the provided lectures and question-bank files. They are not presented as an official answer key unless one exists in the supplied material.

- Source notes identify ambiguous choices, option wording problems, possible slide typos, and answers that require source inference.
- Written items contain worked solutions or instructional solutions, not quotations from an official key.
- “Needs verification” is used only for source items that cannot be supported reliably.

## Available lectures

The generated platform includes 11 available lecture files:

1. Algorithms and URM
2. Generating Computable Functions
3. Other Approaches to Computability
4. Numbering Computable Functions
5. Universal Programs and Normal Form
6. Decidability and Undecidability
7. Recursive and Recursively Enumerable Sets
8. Arithmetic and Gödel's Incompleteness Theorem
9. Reducibility and Degrees
10. Recursive Operators and the Recursion Theorem
12. Complexity of Computation

No Chapter 11 source file is included.

## Run locally

With Python and the project virtual environment:

```powershell
& '.\.venv\Scripts\python.exe' -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173`.

The included static data can also be served by any static web server or suitable static hosting provider.

## Data and source-processing workflow

- `index.html`, `styles.css`, and `app.js` contain the static website.
- `data/` contains the generated lecture, question, and coverage JavaScript used by the browser.
- `extract_inventory.py` inventories and extracts source text.
- `build_data.py` rebuilds `data/lectureData.js`, `data/questionData.js`, and `data/coverageData.js`.

After changing source course files:

```powershell
& '.\.venv\Scripts\python.exe' extract_inventory.py
& '.\.venv\Scripts\python.exe' build_data.py
```

Generated Python caches and virtual-environment folders should not be committed. See `.gitignore`.

## Repository and deployment

Before making this repository or website public, confirm that you have permission to publish the supplied course slides, PDFs, scanned exams, and extracted text. A private repository or private hosting setup may be appropriate for copyrighted or restricted course material.

For GitHub Pages, the repository must contain a deployable static entry point (`index.html`) and its linked CSS, JavaScript, and data files. Repository Settings may need to be configured to publish the selected branch and folder.

## Privacy and progress

The application does not require an account. Study attempts and preferences are stored in the browser's local storage on the user's device. Clearing site data removes that saved progress.

## Source and content caveat

Slide text extraction can omit diagrams, formulas, images, or formatting. The lecture pages and revision points should be used together with the original course slides. Chapter 10's available extracted text is especially limited and should be checked against the source deck.
