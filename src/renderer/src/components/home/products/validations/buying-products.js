const transactionValidation = (transaction) => {
  if (
    !transaction.product_id ||
    !transaction.quantity ||
    !transaction.buyer_id ||
    !transaction.payment_method
  ) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }

  return { success: true };
};


export default transactionValidation;