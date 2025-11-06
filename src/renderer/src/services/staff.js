import URL from "../constant/API_URL";

// grant permission to a staff member
const grantPermission = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/staff/permission`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(id),
    });

    const message = await res.json();
    if (!res.ok) {
      const error = new Error(message.message);
      error.status = res.status;
      throw error;
    }

    return message;
  } catch (error) {
    return {
      header: "Error!",
      message: error.message,
      success: false,
    };
  }
};

const blockUser = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/staff/block`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(id),
    });

    const message = await res.json();
    if (!res.ok) {
      const error = new Error(message.message);
      error.status = res.status;
      throw error;
    }

    return message;
  } catch (error) {
    return {
      header: "Error!",
      message: error.message,
      success: false,
    };
  }
};

const unblockUser = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/staff/unblock`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(id),
    });

    const message = await res.json();
    if (!res.ok) {
      const error = new Error(message.message);
      error.status = res.status;
      throw error;
    }

    return message;
  } catch (error) {
    return {
      header: "Error!",
      message: error.message,
      success: false,
    };
  }
};

export { grantPermission, blockUser, unblockUser };
