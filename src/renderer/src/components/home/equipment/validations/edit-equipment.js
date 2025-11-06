const editEquipmentValidation = (currentInfo, newInfo) => {
  if (
    !newInfo?.equipment_name ||
    !newInfo?.equipment_description ||
    !newInfo?.equipment_type ||
    !newInfo?.equipment_image ||
    !newInfo?.equipment_condition
  ) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }

  if (
    newInfo?.equipment_name === currentInfo?.equipment_name &&
    newInfo?.equipment_description === currentInfo?.equipment_description &&
    newInfo?.equipment_type === currentInfo?.equipment_type &&
    newInfo?.equipment_condition === currentInfo?.equipment_condition &&
    newInfo?.equipment_image === currentInfo?.equipment_image
  ) {
    return {
      header: "Error",
      message: "No changes detected",
      success: false,
    };
  }

  return { success: true };
};

export default editEquipmentValidation;
