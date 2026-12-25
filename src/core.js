const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLead(input = {}) {
  const name = String(input.name ?? "").trim();
  const email = String(input.email ?? "").trim();
  const details = String(input.details ?? "").trim();
  const errors = [];

  if (name.length < 2) errors.push("name must contain at least 2 characters");
  if (!EMAIL_PATTERN.test(email)) errors.push("enter a valid email address");
  if (details.length < 10) errors.push("details must contain at least 10 characters");

  return { valid: errors.length === 0, errors };
}

export function createLeadPreview(input = {}) {
  const validation = validateLead(input);
  if (!validation.valid) {
    throw new TypeError("Cannot create a preview from invalid enquiry details");
  }

  return [
    `Name: ${String(input.name).trim()}`,
    `Email: ${String(input.email).trim()}`,
    `Details: ${String(input.details).trim()}`,
  ].join("\n");
}
