// src/validations/expenseValidation.js

const expenseValidation = (expense) => {
  if (!expense.title || !expense.amount || !expense.date) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }

  if (Number(expense.amount) <= 0) {
    return {
      header: "Error",
      message: "Amount must be a positive number",
      success: false,
    };
  }

  // Optionally, validate date format
  if (isNaN(new Date(expense.date).getTime())) {
    return {
      header: "Error",
      message: "Invalid date format",
      success: false,
    };
  }

  return { success: true };
};

export default expenseValidation;
