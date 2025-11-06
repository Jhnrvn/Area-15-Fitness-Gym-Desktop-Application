const addEquipmentValidation = (equipment) => {
  if (
    !equipment?.equipment_name ||
    !equipment?.equipment_description ||
    !equipment?.equipment_type ||
    !equipment?.image_file ||
    !equipment?.equipment_condition
  ) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }
  return { success: true };
};

export default addEquipmentValidation;
