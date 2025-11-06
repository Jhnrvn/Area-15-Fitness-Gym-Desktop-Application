const severityLevel = (severity) => {
  switch (severity) {
    case "low":
      return { text: "Low - Minor issue", color: "bg-emerald-500" };
    case "medium":
      return { text: "Medium - Moderate concern", color: "bg-yellow-500" };
    case "high":
      return { text: "High - Serious incident", color: "bg-red-500" };
    default:
      return { text: "Low - Minor issue", color: "bg-emerald-500" };
  }
};

export { severityLevel };
