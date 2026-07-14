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

function parseMCQs(text) {
    const mcqs = [];
    const parts = text.split(/\n\s*(\d+)[.\)]\s*/);
    
    for (let i = 1; i < parts.length; i += 2) {
        const qText = parts[i + 1] || "";
        const optParts = qText.split(/\n\s*[a-dA-D][.\)]\s*/);
        
        if (optParts.length >= 3) {
            const question = optParts[0].trim();
            const options = optParts.slice(1, 5).map(o => o.trim().split('\n')[0]);
            mcqs.push({ question, options, answer: 0 });
        }
    }
    return mcqs;
}

async function main() {
    try {
        const inputFile = process.argv[2] || "sample.pdf";
        if (!fs.existsSync(inputFile)) {
            console.log(`File not found: ${inputFile}. Please provide a valid PDF file.`);
            return;
        }
        
        const text = await ocrPdf(inputFile);
        const mcqs = parseMCQs(text);
        
        fs.writeFileSync("output.json", JSON.stringify(mcqs, null, 2));
        console.log("Extraction complete. Output saved to output.json.");
    } catch (error) {
        console.error("An error occurred during extraction:", error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = { ocrPdf, parseMCQs };
