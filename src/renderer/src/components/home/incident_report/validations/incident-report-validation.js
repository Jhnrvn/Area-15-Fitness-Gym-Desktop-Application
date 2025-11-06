const sanitizeText = (text) => {
  if (typeof text !== "string") return "";
  return text
    .replace(/<[^>]*>?/gm, "") // Remove HTML tags
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, "") // Remove control characters
    .trim();
};

const reportInformationValidation = (incident_report) => {
  if (
    !incident_report?.reporter_name ||
    !incident_report?.reporter_role ||
    !incident_report?.report_date ||
    !incident_report?.report_time
  ) {
    return {
      header: "Required Fields",
      message: "Please fill out all the required fields.",
      success: false,
    };
  }

  return { success: true };
};

/**
 * Validate incident details
 *
 * @param {*} incident_report
 * @returns {({ header: string; message: string; success: boolean; } | { success: boolean; header?: undefined; message?: undefined; })}
 */
const incidentDetailsValidation = (incident_report) => {
  if (!incident_report || typeof incident_report !== "object") {
    return {
      header: "Invalid Data",
      message: "Incident data is missing or invalid.",
      success: false,
    };
  }

  const {
    incident_date,
    incident_time,
    location,
    incident_type,
    severity_level,
    incident_description,
  } = incident_report;

  // Sanitize description
  const cleanDescription = sanitizeText(incident_description || "");

  // Check required fields
  if (
    !incident_date ||
    !incident_time ||
    !location ||
    !incident_type ||
    !severity_level ||
    !cleanDescription
  ) {
    return {
      header: "Required Fields",
      message: "Please fill out all required fields before submitting.",
      success: false,
    };
  }

  // Validate date/time logic
  const now = new Date();
  const incidentDateTime = new Date(`${incident_date}T${incident_time}`);

  if (isNaN(incidentDateTime.getTime())) {
    return {
      header: "Invalid Date/Time",
      message: "Please provide a valid date and time of the incident.",
      success: false,
    };
  }

  if (incidentDateTime > now) {
    return {
      header: "Invalid Date/Time",
      message: "Incident date and time cannot be in the future.",
      success: false,
    };
  }

  // Validate description length
  if (cleanDescription.length < 20) {
    return {
      header: "Description Too Short",
      message: "Incident description must be at least 20 characters long.",
      success: false,
    };
  }

  if (cleanDescription.length > 2000) {
    return {
      header: "Description Too Long",
      message: "Incident description must not exceed 2000 characters.",
      success: false,
    };
  }

  // Basic anti-spam (optional)
  if (/https?:\/\//i.test(cleanDescription)) {
    return {
      header: "Invalid Content",
      message: "Links are not allowed in the incident description.",
      success: false,
    };
  }

  return { success: true };
};

const peopleInvolvedValidation = (incident_report) => {
  const { member_name, member_contact, witness_name, witness_contact } =
    incident_report || {};

  // Philippine mobile number format:
  const phoneRegex = /^(09\d{9}|\+639\d{9})$/;

  // Name validation:
  // - only letters (upper/lowercase) and spaces
  // - between 2 and 50 characters
  const nameRegex = /^[A-Za-z\s]{2,50}$/;

  // Validate member_name
  if (member_name && !nameRegex.test(member_name.trim())) {
    return {
      header: "Invalid Member Name",
      message:
        "Member name should only contain letters and spaces, and must be between 2 to 50 characters.",
      success: false,
    };
  }

  // Validate witness_name
  if (witness_name && !nameRegex.test(witness_name.trim())) {
    return {
      header: "Invalid Witness Name",
      message:
        "Witness name should only contain letters and spaces, and must be between 2 to 50 characters.",
      success: false,
    };
  }

  // Validate member_contact if provided
  if (member_contact && !phoneRegex.test(member_contact)) {
    return {
      header: "Invalid Member Contact",
      message:
        "Please enter a valid Philippine phone number (e.g. 09123456789 or +639123456789).",
      success: false,
    };
  }

  // Validate witness_contact if provided
  if (witness_contact && !phoneRegex.test(witness_contact)) {
    return {
      header: "Invalid Witness Contact",
      message:
        "Please enter a valid Philippine phone number (e.g. 09123456789 or +639123456789).",
      success: false,
    };
  }

  return {
    header: "Success",
    message: "Validation passed.",
    success: true,
  };
};

const medicalAttentionValidation = (incident_report) => {
  // Extract values safely
  const { action_taken, injury_details, equipment_involved } =
    incident_report || {};

  // Only action_taken is required
  if (!action_taken || action_taken.trim() === "") {
    return {
      header: "Required Field",
      message: "Please fill out the 'Action Taken' field.",
      success: false,
    };
  }

  // No validation needed for optional fields
  return { success: true };
};

export {
  reportInformationValidation,
  incidentDetailsValidation,
  peopleInvolvedValidation,
  medicalAttentionValidation,
};
