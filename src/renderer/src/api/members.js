import URL from "../constant/API_URL";

// function that adds new member
const addNewMember = async (member) => {
  try {
    const res = await fetch(`${URL}api/members/add-member`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(member),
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

// function for member clock-in attendance
const memberClockIn = async (member) => {
  try {
    if (!member) {
      return;
    }
    const res = await fetch(`${URL}api/members/attendance/clock-in`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ id: member }),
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
      header: "Error! ",
      message: error.message,
      success: false,
    };
  }
};

// function for member clock-out attendance
const memberClockOut = async (member) => {
  try {
    if (!member) {
      return;
    }
    const res = await fetch(`${URL}api/members/attendance/clock-out`, {
      method: "PATCH",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ id: member }),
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
      header: "Error! ",
      message: error.message,
      success: false,
    };
  }
};

// function that renews membership
const renewMembershipPlan = async (renew_plan) => {
  try {
    const res = await fetch(`${URL}api/members/renew-membership`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(renew_plan),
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

// function that updates member details
const updateMemberDetails = async (newInfo) => {
  try {
    const res = await fetch(`${URL}api/members/update-details`, {
      method: "PATCH",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(newInfo),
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
  addNewMember,
  memberClockIn,
  memberClockOut,
  renewMembershipPlan,
  updateMemberDetails,
};
