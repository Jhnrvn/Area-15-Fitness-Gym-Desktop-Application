const editFormValidation = (plan) => {
  const {
    plan_name,
    plan_price,
    plan_duration,
    plan_features,
    plan_description,
  } = plan;

  // Check required fields
  if (
    !plan_name?.trim() ||
    !plan_price ||
    !plan_duration ||
    !plan_description?.trim()
  ) {
    return {
      header: "Error!",
      message: "All fields are required",
      success: false,
    };
  }

  // Validate plan_name
  if (typeof plan_name !== "string" || plan_name.trim().length < 3) {
    return {
      header: "Error!",
      message: "Plan name must be at least 3 characters",
      success: false,
    };
  }

  // Validate plan_price
  // Regex: only digits, optional decimal up to 2 digits
  const priceRegex = /^\d+(\.\d{1,2})?$/;
  if (typeof plan_price === "string") {
    if (!priceRegex.test(plan_price.trim())) {
      return {
        header: "Error!",
        message: "Plan price must be a valid number with up to 2 decimals",
        success: false,
      };
    }
  } else if (typeof plan_price === "number") {
    if (plan_price < 0) {
      return {
        header: "Error!",
        message: "Plan price cannot be negative",
        success: false,
      };
    }
  } else {
    return {
      header: "Error!",
      message: "Plan price must be a valid number",
      success: false,
    };
  }


  // Validate plan_features
  if (!Array.isArray(plan_features) || plan_features.length === 0) {
    return {
      header: "Error!",
      message: "Add at least one feature",
      success: false,
    };
  }

  for (let feature of plan_features) {
    if (typeof feature !== "object") {
      console.log(feature);
      return {
        header: "Error!",
        message: "Each feature must be a non-empty string",
        success: false,
      };
    }
  }

  // Validate plan_description
  if (
    typeof plan_description !== "string" ||
    plan_description.trim().length < 20
  ) {
    return {
      header: "Error!",
      message: "Plan description must be at least 20 characters",
      success: false,
    };
  }

  return {
    header: "Success!",
    message: "Plan added successfully",
    success: true,
  };
};

export { editFormValidation };
