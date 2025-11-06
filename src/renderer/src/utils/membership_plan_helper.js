const displayDuration = (plan_duration) => {
  if (plan_duration === "1_day") {
    return { plan: "Daily", description: "1 Day Membership" };
  }

  if (plan_duration === "15_days") {
    return { plan: "15 Days", description: "15 Days Membership" };
  }

  if (plan_duration === "1_month") {
    return { plan: "Monthly", description: "1 Month Membership" };
  }

  if (plan_duration === "3_months") {
    return { plan: "3 Months", description: "3 Months Membership" };
  }

  if (plan_duration === "6_months") {
    return { plan: "Half-Year", description: "6 Months Membership" };
  }

  if (plan_duration === "1_year") {
    return { plan: "Yearly", description: "1 Year Membership" };
  }
  return { plan: "", description: "" };
};

export { displayDuration };
