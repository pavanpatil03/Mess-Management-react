export function validateNewMember(name, contactNo, joiningDate) {
  if (!String(name || "").trim() || !String(contactNo || "").trim() || !joiningDate) {
    return "Please fill all fields";
  }
  if (!/^[0-9]{10}$/.test(String(contactNo).trim())) {
    return "Contact number must be 10 digits";
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(joiningDate)) {
    return "Joining date is invalid";
  }
  return "";
}

export function validateMember(form) {
  const validation = validateNewMember(form.name, form.contactNo, form.joiningDate);
  if (validation) return validation;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(form.expiryDate || "")) {
    return "Expiry date is invalid";
  }
  if (form.expiryDate < form.joiningDate) {
    return "Expiry date cannot be before the joining date";
  }
  return "";
}

export function validateSettings(form) {
  if (!String(form.messName || "").trim()) return "Mess name is required";
  const mealPrice = Number(form.mealPrice);
  if (!Number.isFinite(mealPrice) || mealPrice < 1) return "Meal price must be at least 1";
  const autoExpiryDays = Number(form.autoExpiryDays);
  if (!Number.isInteger(autoExpiryDays) || autoExpiryDays < 1) {
    return "Auto expiry days must be at least 1";
  }
  if (!/^[0-9]{10}$/.test(String(form.supportPhone || "").trim())) {
    return "Support phone must be 10 digits";
  }
  return "";
}
