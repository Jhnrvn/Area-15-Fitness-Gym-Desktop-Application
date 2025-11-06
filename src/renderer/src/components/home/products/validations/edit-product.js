const editProductValidation = (product) => {
  if (
    !product?.product_name ||
    !product?.product_price ||
    !product?.product_category
  )
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };

  if (product?.product_price <= 0) {
    return {
      header: "Error",
      message: "Product price must be greater than 0",
      success: false,
    };
  }

  if (!product?.product_image) {
    return {
      header: "Error",
      message: "Please, upload product image",
      success: false,
    };
  }

  return { success: true };
};

export default editProductValidation;
