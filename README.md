[![CI](https://github.com/prajwal918/future-mcq/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/prajwal918/future-mcq/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

# future-mcq

This repository is built with strict enterprise engineering standards, focusing on resilient architecture, graceful error handling, and robust continuous integration.

## 🏗️ System Architecture

```mermaid
graph TD
    A[User / CLI] -->|Input PDF| B(index.js: main)
    B --> C{File Exists?}
    C -- Yes --> D[ocrPdf: Extract Text via Tesseract]
    D --> E[parseMCQs: Parse into JSON]
    E --> F[Output: output.json]
    C -- No --> G[Error Handling]
    B -. Error .-> G
```

## 🚀 Setup Instructions

```bash
docker-compose up --build -d
```

## 📂 Structure

Following standard design patterns for a predictable layout.

---

## Original Readme

# future-mcq

This repository is built with strict enterprise engineering standards, focusing on resilient architecture, graceful error handling, and robust continuous integration.

## 🏗️ System Architecture

```mermaid
graph TD
    A[User / CLI] -->|Input PDF| B(index.js: main)
    B --> C{File Exists?}
    C -- Yes --> D[ocrPdf: Extract Text via Tesseract]
    D --> E[parseMCQs: Parse into JSON]
    E --> F[Output: output.json]
    C -- No --> G[Error Handling]
    B -. Error .-> G
```

## 🚀 Setup Instructions

```bash
docker-compose up --build -d
```

## 📂 Structure

Following standard design patterns for a predictable layout.

---

## Original Readme

# 🚀 Future MCQ - Master Extraction Guide

> **Copy the prompt below to extract MCQs from any PDF to your quiz website**

---

## 📋 THE MASTER PROMPT

Copy everything in the code block below and paste to GitHub Copilot:

```
I need to extract MCQs from PDF/DOCX files and add them to my quiz website.

**Website:** https://prajwal918.github.io/all-mcq/
**Repo:** https://github.com/prajwal918/all-mcq.git
**Branch:** master (NOT main)

## RULES:
1. Extract MCQs ONLY from the PDF - DO NOT create questions from internet
2. Use OCR (tesseract.js + pdf-to-png-converter) for scanned PDFs
3. Keep question numbers and text EXACTLY as in PDF
4. For MATH/MATRICES - Use KaTeX LaTeX format:
   - Matrices: $\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$
   - Symbols: $\lambda$, $\neq$, $\times$, $\det$, $\text{tr}$
5. Answer index is 0-based (A=0, B=1, C=2, D=3)
6. Verify ALL questions are extracted - don't skip any
7. Check PDF page by page for completeness

## JSON FORMAT:
{
  "subject_key": [
    {
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": 0
    }
  ]
}

## STEPS:
1. Clone repo: git clone https://github.com/prajwal918/all-mcq.git
2. cd all-mcq
3. npm install pdf-parse mammoth tesseract.js pdf-to-png-converter
4. Extract text from PDF (use OCR if scanned)
5. Parse MCQs into JSON format
6. Update all_questions.json
7. Update CATALOG in index.html if adding new subject
8. git add . && git commit && git push origin master

## CURRENT SUBJECTS IN WEBSITE:
- Unit 1: dbms (40), sepm (48), maths (68)
- Unit 2: daa_unit2 (49), dbms_unit2 (50), sepm_unit2 (25), maths_unit2 (37)

## TO ADD NEW SUBJECT:
Add to CATALOG in index.html:
new_subject: { name: "Subject Name", icon: "📊", description: "Description", unit: 1 }
```

---

## 🔧 TECHNICAL REFERENCE

### OCR Code for Scanned PDFs
```javascript
const Tesseract = require("tesseract.js");
const { pdfToPng } = require("pdf-to-png-converter");
const fs = require("fs");

async function ocrPdf(pdfPath) {
    console.log("Converting PDF to images...");
    const pages = await pdfToPng(pdfPath, { viewportScale: 2.5 });
    
    let allText = "";
    for (let i = 0; i < pages.length; i++) {
        console.log(`OCR page ${i+1}/${pages.length}...`);
        const result = await Tesseract.recognize(pages[i].content, "eng");
        allText += `\n=== PAGE ${i+1} ===\n${result.data.text}`;
    }
    return allText;
}

// Usage
ocrPdf("your-file.pdf").then(text => {
    fs.writeFileSync("output.txt", text);
    console.log("Done!");
});
```

### LaTeX Matrix Cheatsheet
```latex
# 2x2 Matrix
$\begin{bmatrix} a & b \\ c & d \end{bmatrix}$

# 3x3 Matrix  
$\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$

# Augmented Matrix (with vertical line)
$\begin{bmatrix} 1 & 2 & | & 5 \\ 3 & 4 & | & 6 \end{bmatrix}$

# Column Vector
$\begin{bmatrix} x \\ y \\ z \end{bmatrix}$

# Greek Letters
$\lambda$ $\alpha$ $\beta$ $\gamma$ $\theta$ $\sigma$

# Math Symbols
$\neq$ (not equal)    $\leq$ (≤)    $\geq$ (≥)
$\times$ (×)          $\div$ (÷)    $\pm$ (±)
$\rightarrow$ (→)     $\in$ (∈)     $\infty$ (∞)

# Functions
$\det(A)$    $\text{tr}(A)$    $\text{Rank}(A)$
$\sin(x)$    $\cos(x)$         $\log(x)$
```

### MCQ Parsing Template
```javascript
const fs = require("fs");

function parseMCQs(text) {
    const mcqs = [];
    
    // Split by question numbers (1., 2., etc.)
    const parts = text.split(/\n\s*(\d+)[.\)]\s*/);
    
    for (let i = 1; i < parts.length; i += 2) {
        const qText = parts[i + 1] || "";
        
        // Split by options (a), b), c), d))
        const optParts = qText.split(/\n\s*[a-dA-D][.\)]\s*/);
        
        if (optParts.length >= 3) {
            const question = optParts[0].trim();
            const options = optParts.slice(1, 5).map(o => o.trim().split('\n')[0]);
            
            // Default answer 0 - VERIFY MANUALLY!
            mcqs.push({ question, options, answer: 0 });
        }
    }
    return mcqs;
}

// Usage
const text = fs.readFileSync("extracted.txt", "utf-8");
const mcqs = parseMCQs(text);
console.log(JSON.stringify(mcqs, null, 2));
```

---

## 📁 FILE STRUCTURE

```
all-mcq/
├── index.html          # Quiz website (has CATALOG for subjects)
├── all_questions.json  # All MCQ data
├── PROMPT.md          # This guide (also in repo)
├── CONTINUE_WORK.md   # Session notes
└── images/            # For question images if needed
```

---

## ✅ CHECKLIST BEFORE PUSHING

- [ ] All questions extracted from PDF
- [ ] Question text matches PDF exactly
- [ ] All 4 options present for each question
- [ ] Correct answer index set (0-3)
- [ ] Matrices in LaTeX format
- [ ] Special symbols converted ($\lambda$, $\neq$, etc.)
- [ ] No duplicate questions
- [ ] CATALOG updated in index.html (if new subject)
- [ ] Tested locally (open index.html)

---

## 🔗 LINKS

- **Live Quiz:** https://prajwal918.github.io/all-mcq/
- **Repository:** https://github.com/prajwal918/all-mcq
- **KaTeX Docs:** https://katex.org/docs/supported.html

---

## 📊 CURRENT STATS (2026-04-04)

| Subject | Unit 1 | Unit 2 |
|---------|--------|--------|
| DAA | 0 | 49 |
| DBMS | 40 | 50 |
| SEPM | 48 | 25 |
| Maths | 68 | 37 |
| **Total** | **156** | **161** |

**Grand Total: 317 MCQs**

---

## ⚠️ IMPORTANT NOTES

1. **MP Unit 2 PDF has NO MCQs** - It only contains essay questions, skip it
2. **Always use master branch** - Website deploys from master, not main
3. **OCR for scanned PDFs** - If PDF text extraction gives garbage, use OCR
4. **Verify answers** - Default answer is 0, manually verify correct answers
5. **Test before pushing** - Open index.html locally to verify

---

*Created: 2026-04-04*
*Author: prajwal918*
