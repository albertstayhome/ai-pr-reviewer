#!/usr/bin/env node
const { execSync } = require('child_process');

async function main() {
    console.log("=========================================");
    console.log("Support the developer: https://polar.sh/albertstayhome");
    console.log("=========================================\n");

    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) {
        console.error("Error: GEMINI_API_KEY environment variable is missing.");
        process.exit(1);
    }

    let diff = "";
    try {
        diff = execSync('git diff main...HEAD', { encoding: 'utf-8' });
    } catch (e) {
        try {
            diff = execSync('git diff', { encoding: 'utf-8' });
        } catch (e2) {
            console.error("Error getting git diff. Make sure you are in a git repository.");
            process.exit(1);
        }
    }

    if (!diff) {
        console.log("No changes detected in git diff.");
        return;
    }

    const prompt = `Please provide a comprehensive code review with security, performance, and style suggestions for the following git diff:\n\n${diff}`;

    try {
        console.log("Analyzing diff with Gemini...");
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.7-flash:generateContent?key=${geminiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        });

        if (!response.ok) {
            const err = await response.text();
            throw new Error(`Gemini API error: ${response.status} ${err}`);
        }

        const data = await response.json();
        const review = data.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (review) {
            console.log("\n=== Code Review ===\n");
            console.log(review);
            console.log("\n=========================================");
            console.log("Support the developer: https://polar.sh/albertstayhome");
            console.log("=========================================\n");
        } else {
            console.log("No review generated.");
        }
    } catch (e) {
        console.error("Error generating review:", e.message);
    }
}

main();
