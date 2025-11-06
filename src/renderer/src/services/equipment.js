import URL from "../constant/API_URL";

// add new equipment
const addEquipment = async (equipment) => {
  if (!equipment) return;

  try {
    const res = await fetch(`${URL}api/v1/equipment/`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(equipment),
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }

    const message = await res.json();
    return message;
  } catch (error) {
    return {
      header: "Error!",
      message: error.message,
      success: false,
    };
  }
};

const editEquipment = async (currentEquipment, newEquipment) => {
  if (!currentEquipment || !newEquipment) return;
  if (currentEquipment.equipment_image !== newEquipment.equipment_image) {
    newEquipment = {
      ...newEquipment,
      image_file: newEquipment.equipment_image,
    };
  }

  try {
    const res = await fetch(`${URL}api/v1/equipment/`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(newEquipment),
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }

    const message = await res.json();
    return message;
  } catch (error) {
    return {
      header: "Error!",
      message: error.message,
      success: false,
    };
  }
};

const deleteEquipment = async (id) => {
  if (!id) return;

  try {
    const res = await fetch(`${URL}api/v1/equipment/${id}`, {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }

    const message = await res.json();
    return message;
  } catch (error) {
    return {
      header: "Error!",
      message: error.message,
      success: false,
    };
  }
};

export { addEquipment, editEquipment, deleteEquipment };
