import { validateLead, createLeadPreview } from "./src/core.js";

const form = document.querySelector("#lead-form");
const result = document.querySelector("#form-result");
const runButton = document.querySelector("#run-check");
const runCount = document.querySelector("#run-count");
const runStatus = document.querySelector("#run-status");
let checks = 0;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(form).entries());
  const validation = validateLead(values);
  result.hidden = false;
  result.classList.toggle("error", !validation.valid);

  if (!validation.valid) {
    result.textContent = "Please fix: " + validation.errors.join("; ");
    return;
  }

  result.textContent = "Validation passed. Preview only — nothing was sent.\n\n" + createLeadPreview(values);
});

runButton.addEventListener("click", () => {
  checks += 1;
  runCount.textContent = String(checks);
  runStatus.textContent = `PASS — browser click event received (#${checks}).`;
});
