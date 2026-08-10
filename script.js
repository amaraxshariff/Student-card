const container = document.getElementById("container");
const form = document.getElementById("form");
const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");
const branch = document.getElementById("branch");

form.addEventListener("submit", (e) => {
    console.log("form");
    e.preventDefault();

    // Read input values
    const studentNameInput = studentName.value;
    const studentIdInput = studentId.value;
    const branchInput = branch.value;

    // Check if a card already exists
    const existingCard = document.querySelector(".generatedCard");

    // Remove the existing card
    if (existingCard) {
        existingCard.remove();
    }

    // Create a new card
    const jsCard = document.createElement("div");
    jsCard.className = "generatedCard";

    // Create heading
    const cardHeading = document.createElement("h2");
    cardHeading.textContent = "Student Card";

    // Create paragraphs
    const jsStuName = document.createElement("p");
    const jsStuId = document.createElement("p");
    const jsBranch = document.createElement("p");

    // Set text
    jsStuName.textContent = `Name: ${studentNameInput}`;
    jsStuId.textContent = `ID: ${studentIdInput}`;
    jsBranch.textContent = `Branch: ${branchInput}`;

    // Add elements to card
    jsCard.appendChild(cardHeading);
    jsCard.appendChild(jsStuName);
    jsCard.appendChild(jsStuId);
    jsCard.appendChild(jsBranch);

    // Display card
    container.appendChild(jsCard);

    // Clear form
    form.reset();
});



