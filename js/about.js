const contactForm = document.querySelector("#contact-name").closest("form");

function updateFieldError(field) {
    const error = document.getElementById(`${field.id.replace("contact-", "")}-error`);
    if (field.validity.valid) {
        field.removeAttribute("aria-invalid");
        error.hidden = true;
        error.textContent = "";
        return;
    }

    field.setAttribute("aria-invalid", "true");
    error.textContent = field.validity.valueMissing
        ? "Please complete this field."
        : "Please enter a valid email address.";
    error.hidden = false;
}

contactForm.addEventListener("submit", (event) => {
    const fields = contactForm.querySelectorAll("input[required], textarea[required]");
    fields.forEach(updateFieldError);

    const firstInvalidField = Array.from(fields).find((field) => !field.validity.valid);
    if (firstInvalidField) {
        event.preventDefault();
        firstInvalidField.focus();
    }
});

contactForm.addEventListener("input", (event) => {
    const field = event.target;
    if (field.getAttribute("aria-invalid") === "true") {
        const error = document.getElementById(`${field.id.replace("contact-", "")}-error`);
        field.removeAttribute("aria-invalid");
        error.hidden = true;
        error.textContent = "";
    }
});

const learningForm = document.querySelector("#learning-form");
const animalInput = document.querySelector("#animal-input");
const learningList = document.querySelector("#learning-list");
const learningListStatus = document.querySelector("#learning-list-status");

animalInput.addEventListener("input", () => {
    animalInput.classList.toggle("has-content", animalInput.value.trim().length > 0);
    if (animalInput.value.trim()) {
        animalInput.removeAttribute("aria-invalid");
        learningListStatus.textContent = "";
    }
});

learningForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const animalName = animalInput.value.trim();

    if (!animalName) {
        animalInput.setAttribute("aria-invalid", "true");
        learningListStatus.textContent = "Enter an animal name before adding it.";
        animalInput.focus();
        return;
    }

    animalInput.removeAttribute("aria-invalid");
    const listItem = document.createElement("li");
    const animalLabel = document.createElement("span");
    const removeButton = document.createElement("button");

    animalLabel.textContent = animalName;
    removeButton.className = "button remove-item";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${animalName}`);
    removeButton.addEventListener("click", () => {
        listItem.remove();
        learningListStatus.textContent = `${animalName} removed from your learning list.`;
    });

    listItem.appendChild(animalLabel);
    listItem.appendChild(removeButton);
    learningList.appendChild(listItem);
    learningListStatus.textContent = `${animalName} added to your learning list.`;
    learningForm.reset();
    animalInput.classList.remove("has-content");
    animalInput.focus();
});

const spiderFacts = [
    "Jumping spiders use excellent vision to spot and follow their prey.",
    "Many jumping spiders can leap many times their own body length.",
    "Jumping spiders often turn to look directly at things they notice."
];
const spiderFact = document.querySelector("#spider-fact");
const factButton = document.querySelector("#fact-button");
let currentFactIndex = 0;

factButton.addEventListener("click", () => {
    currentFactIndex = (currentFactIndex + 1) % spiderFacts.length;
    spiderFact.textContent = spiderFacts[currentFactIndex];
});
