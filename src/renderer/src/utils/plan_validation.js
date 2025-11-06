const planValidation = (plan) => {
  const {
    plan_name,
    plan_price,
    plan_duration,
    plan_features,
    plan_description,
  } = plan;

  if (!plan_name || !plan_price || !plan_duration || !plan_description) {
    return {
      header: "Error!",
      message: "All fields are required",
      success: false,
    };
  }

  if (plan_price < 0) {
    return {
      header: "Error!",
      message: "Plan price cannot be negative",
      success: false,
    };
  }

  if (plan_features.length <= 0) {
    return {
      header: "Error!",
      message: "Add at least one feature",
      success: false,
    };
  }

  if (plan_description.length <= 20) {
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

export default planValidation;
