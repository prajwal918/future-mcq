const assert = require('assert');
const { parseMCQs } = require('./index.js');

function runTests() {
    console.log("Running tests...");
    try {
        const sampleText = `
1. What is 2+2?
a) 3
b) 4
c) 5
d) 6
`;
        const result = parseMCQs(sampleText);
        assert.strictEqual(result.length, 1);
        assert.strictEqual(result[0].question, "What is 2+2?");
        assert.deepStrictEqual(result[0].options, ["3", "4", "5", "6"]);
        assert.strictEqual(result[0].answer, 0);
        console.log("All tests passed successfully!");
    } catch (error) {
        console.error("Test failed:", error);
        process.exit(1);
    }
}

runTests();
