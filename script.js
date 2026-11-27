
// ==========================================
// AI PROMPT QUALITY CHECKER
// JavaScript Functionality
// ==========================================


// ==========================================
// 1. PROMPT COMPONENTS AND KEYWORDS
// ==========================================

const components = [

    {
        name: "Role",

        keywords: [
            "act as",
            "role:",
            "you are",
            "act like",
            "as a"
        ],

        suggestion:
            "Add a role. Example: Act as a professional teacher."
    },

    {
        name: "Task",

        keywords: [
            "task:",
            "write",
            "create",
            "explain",
            "generate",
            "design",
            "develop",
            "analyze",
            "summarize",
            "build",
            "classify"
        ],

        suggestion:
            "Clearly describe the task. Example: Create a student management system."
    },

    {
        name: "Context",

        keywords: [
            "context:",
            "background",
            "for students",
            "for college",
            "designed for",
            "purpose",
            "audience",
            "scenario"
        ],

        suggestion:
            "Add context. Example: This application is designed for college students."
    },

    {
        name: "Constraints",

        keywords: [
            "constraints:",
            "constraint",
            "must",
            "should",
            "maximum",
            "minimum",
            "avoid",
            "do not",
            "within",
            "requirements"
        ],

        suggestion:
            "Add constraints. Example: Use simple English and keep it under 200 words."
    },

    {
        name: "Output Format",

        keywords: [
            "output format",
            "bullet points",
            "in a table",
            "as a list",
            "json",
            "markdown",
            "format:",
            "paragraph",
            "step by step"
        ],

        suggestion:
            "Specify the output format. Example: Present the answer in bullet points."
    }

];


// ==========================================
// 2. GET HTML ELEMENTS
// ==========================================

const promptInput =
    document.getElementById("promptInput");

const studentName =
    document.getElementById("studentName");

const checkBtn =
    document.getElementById("checkBtn");

const sampleBtn =
    document.getElementById("sampleBtn");

const clearBtn =
    document.getElementById("clearBtn");

const errorMessage =
    document.getElementById("errorMessage");

const emptyState =
    document.getElementById("emptyState");

const analysisResults =
    document.getElementById("analysisResults");

const componentResults =
    document.getElementById("componentResults");

const scoreValue =
    document.getElementById("scoreValue");

const ratingValue =
    document.getElementById("ratingValue");

const scorePercentage =
    document.getElementById("scorePercentage");

const progressBar =
    document.getElementById("progressBar");

const progressText =
    document.getElementById("progressText");

const suggestionList =
    document.getElementById("suggestionList");

const overallFeedback =
    document.getElementById("overallFeedback");


// ==========================================
// 3. GET PERFORMANCE RATING
// ==========================================

function getRating(score) {

    if (score === 100) {
        return "🏆 Excellent";
    }

    if (score === 80) {
        return "🌟 Very Good";
    }

    if (score === 60) {
        return "👍 Good";
    }

    if (score === 40) {
        return "📘 Average";
    }

    return "⚠️ Needs Improvement";

}


// ==========================================
// 4. CHECK PROMPT FUNCTION
// ==========================================

function checkPrompt() {

    // Get prompt text
    const prompt = promptInput.value.trim();

    // Reset previous error
    errorMessage.style.display = "none";
    errorMessage.textContent = "";

    // Validate empty input
    if (prompt === "") {

        errorMessage.textContent =
            "⚠️ Please enter an AI prompt before checking!";

        errorMessage.style.display = "block";

        promptInput.focus();

        return;
    }

    // Convert prompt into lowercase
    // This makes keyword detection case-insensitive
    const lowerPrompt = prompt.toLowerCase();

    // Initialize score and missing components
    let score = 0;

    let detectedCount = 0;

    let missingComponents = [];

    // Clear old results
    componentResults.innerHTML = "";

    suggestionList.innerHTML = "";

    overallFeedback.textContent = "";


    // ======================================
    // 5. DETECT FIVE PROMPT COMPONENTS
    // ======================================

    components.forEach(function(component) {

        // Check whether any keyword exists
        const isDetected = component.keywords.some(
            function(keyword) {

                return lowerPrompt.includes(
                    keyword.toLowerCase()
                );

            }
        );

        // Create result card
        const item = document.createElement("div");

        item.classList.add("component-item");

        // Create component name
        const name = document.createElement("span");

        name.classList.add("component-name");

        name.textContent = component.name;

        // Create status
        const status = document.createElement("span");

        status.classList.add("component-status");

        // Detected component
        if (isDetected) {

            score += 20;

            detectedCount++;

            item.classList.add("detected");

            status.textContent = "✓ Detected +20";

        }

        // Missing component
        else {

            item.classList.add("missing");

            status.textContent = "✕ Missing 0";

            missingComponents.push(component);

        }

        // Add elements to result card
        item.appendChild(name);

        item.appendChild(status);

        componentResults.appendChild(item);

    });


    // ======================================
    // 6. DISPLAY SCORE
    // ======================================

    scoreValue.textContent = score + " / 100";

    scorePercentage.textContent =
        score + "% Complete";


    // ======================================
    // 7. DISPLAY PERFORMANCE RATING
    // ======================================

    ratingValue.textContent = getRating(score);


    // ======================================
    // 8. ANIMATED PROGRESS BAR
    // ======================================

    progressBar.style.width = "0%";

    // Trigger animation after resetting width
    requestAnimationFrame(function() {

        requestAnimationFrame(function() {

            progressBar.style.width = score + "%";

        });

    });


    // ======================================
    // 9. DISPLAY IMPROVEMENT PROGRESS
    // ======================================

    progressText.textContent =
        detectedCount +
        " out of 5 components detected. " +
        missingComponents.length +
        " component(s) need improvement.";


    // ======================================
    // 10. IMPROVEMENT SUGGESTIONS
    // ======================================

    if (missingComponents.length > 0) {

        missingComponents.forEach(function(component) {

            const li = document.createElement("li");

            li.textContent = component.suggestion;

            suggestionList.appendChild(li);

        });

    }

    else {

        const li = document.createElement("li");

        li.textContent =
            "Excellent! All five prompt components are detected.";

        suggestionList.appendChild(li);

    }


    // ======================================
    // 11. OVERALL FEEDBACK
    // ======================================

    if (score === 100) {

        overallFeedback.textContent =
            "🏆 Excellent! Your prompt contains all five components.";

    }

    else if (score === 80) {

        overallFeedback.textContent =
            "🌟 Very Good! Add the missing component to get full marks.";

    }

    else if (score === 60) {

        overallFeedback.textContent =
            "👍 Good! Improve the missing components.";

    }

    else if (score === 40) {

        overallFeedback.textContent =
            "📘 Average! Your prompt needs more details.";

    }

    else {

        overallFeedback.textContent =
            "⚠️ Needs Improvement! Try including all five components.";

    }


    // ======================================
    // 12. SHOW ANALYSIS RESULTS
    // ======================================

    emptyState.hidden = true;

    analysisResults.hidden = false;

}


// ==========================================
// 13. LOAD SAMPLE PROMPT
// ==========================================

function loadSample() {

    promptInput.value =

`Act as a professional frontend web developer.

Task: Create a student management web application.

Context: This application is designed for college students to manage their academic information.

Constraints: Use HTML, CSS and JavaScript. Keep the design simple, responsive and easy to use.

Output Format: Provide the complete source code with explanations in bullet points.`;


    errorMessage.style.display = "none";

    promptInput.focus();

}


// ==========================================
// 14. CLEAR INPUT AND RESULTS
// ==========================================

function clearAll() {

    // Clear input fields
    promptInput.value = "";

    studentName.value = "";

    // Hide previous error
    errorMessage.textContent = "";

    errorMessage.style.display = "none";

    // Clear component results
    componentResults.innerHTML = "";

    // Clear suggestions
    suggestionList.innerHTML = "";

    overallFeedback.textContent = "";

    // Reset score
    scoreValue.textContent = "0 / 100";

    ratingValue.textContent = "Not Evaluated";

    scorePercentage.textContent = "0% Complete";

    // Reset progress bar
    progressBar.style.width = "0%";

    progressText.textContent =
        "0 out of 5 components detected.";

    // Show initial state
    analysisResults.hidden = true;

    emptyState.hidden = false;

    promptInput.focus();

}


// ==========================================
// 15. BUTTON EVENT LISTENERS
// ==========================================

checkBtn.addEventListener(
    "click",
    checkPrompt
);

sampleBtn.addEventListener(
    "click",
    loadSample
);

clearBtn.addEventListener(
    "click",
    clearAll
);


// ==========================================
// END OF APPLICATION
// ==========================================
