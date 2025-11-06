const restockingValidation = (data) => {
  if (data.quantity < 1) {
    return {
      header: "Error",
      message: "Quantity must be greater than 0.",
      success: false,
    };
  }

  return { success: true };
};

export default restockingValidation;
