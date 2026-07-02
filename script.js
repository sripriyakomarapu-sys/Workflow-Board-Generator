// ===============================
// GET ELEMENTS
// ===============================

const projectName = document.getElementById("projectName");
const platform = document.getElementById("platform");
const projectType = document.getElementById("projectType");
const teamSize = document.getElementById("teamSize");
const complexity = document.getElementById("complexity");
const stages = document.getElementById("stages");
const outputFormat = document.getElementById("outputFormat");

const sampleCards = document.getElementById("sampleCards");
const labels = document.getElementById("labels");
const priorities = document.getElementById("priorities");
const dueDates = document.getElementById("dueDates");
const assignees = document.getElementById("assignees");
const checklists = document.getElementById("checklists");

const output = document.getElementById("output");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadTxtBtn = document.getElementById("downloadTxtBtn");


// ===============================
// GENERATE PROMPT
// ===============================

generateBtn.addEventListener("click", () => {

    if (projectName.value.trim() === "") {
        alert("Please enter the Project Name.");
        return;
    }

    let prompt = `Act as an expert Agile Project Manager.

Create a professional workflow board.

Project Name:
${projectName.value}

Board Platform:
${platform.value}

Project Type:
${projectType.value}

Team Size:
${teamSize.value}

Workflow Complexity:
${complexity.value}

Workflow Stages:
${stages.value}

Requirements:
`;

    if (sampleCards.checked)
        prompt += "\n• Include realistic sample task cards.";

    if (labels.checked)
        prompt += "\n• Add labels for every task.";

    if (priorities.checked)
        prompt += "\n• Assign priorities (High, Medium, Low).";

    if (dueDates.checked)
        prompt += "\n• Add realistic due dates.";

    if (assignees.checked)
        prompt += "\n• Assign team members to tasks.";

    if (checklists.checked)
        prompt += "\n• Include task checklists.";

    prompt += `

Return the complete workflow board in ${outputFormat.value} format.

The workflow board should be detailed, realistic, and ready to use in ${platform.value}.`;

    output.value = prompt;

});


// ===============================
// COPY PROMPT
// ===============================

copyBtn.addEventListener("click", () => {

    if (output.value.trim() === "") {
        alert("Generate a prompt first.");
        return;
    }

    navigator.clipboard.writeText(output.value);

    alert("Prompt copied successfully!");

});


// ===============================
// DOWNLOAD TXT
// ===============================

downloadTxtBtn.addEventListener("click", () => {

    if (output.value.trim() === "") {
        alert("Generate a prompt first.");
        return;
    }

    const blob = new Blob([output.value], {
        type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = `${projectName.value || "Workflow_Board_Prompt"}.txt`;

    link.click();

});