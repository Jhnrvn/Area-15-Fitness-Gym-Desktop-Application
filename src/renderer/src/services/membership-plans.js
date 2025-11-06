import URL from "../constant/API_URL";

// add membership plans
const addMembershipPlan = async (membershipPlan, role) => {
  // check if user is admin and membershipPlan is an object
  if (typeof membershipPlan !== "object" || !role || role !== "Admin") {
    return {
      header: "Error!",
      message: "You are not authorized to perform this action",
      success: false,
    };
  }

  try {
    const res = await fetch(`${URL}api/v1/membership-plan/`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(membershipPlan),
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

const updateMembershipPlan = async (membershipPlan, role) => {
  // check if user is admin and membershipPlan is an object
  if (typeof membershipPlan !== "object" || !role || role !== "Admin") {
    return {
      header: "Error!",
      message: "You are not authorized to perform this action",
      success: false,
    };
  }

  try {
    const res = await fetch(`${URL}api/v1/membership-plan/`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },

      body: JSON.stringify(membershipPlan),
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

const archiveMembershipPlan = async (id, role) => {
  if (!id || role !== "Admin") {
    return {
      header: "Error!",
      message: "You are not authorized to perform this action",
      success: false,
    };
  }

  try {
    const res = await fetch(`${URL}api/v1/membership-plan/archive/${id}`, {
      method: "PATCH",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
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

const unarchiveMembershipPlan = async (id, role) => {
  if (!id || role !== "Admin") {
    return {
      header: "Error!",
      message: "You are not authorized to perform this action",
      success: false,
    };
  }

  try {
    const res = await fetch(`${URL}api/v1/membership-plan/unarchive/${id}`, {
      method: "PATCH",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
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
export {
  addMembershipPlan,
  updateMembershipPlan,
  archiveMembershipPlan,
  unarchiveMembershipPlan,
};
