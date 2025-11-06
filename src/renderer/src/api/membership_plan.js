import URL from "../constant/API_URL";

// add membership plans
const addMembershipPlan = async (membershipPlan) => {
  try {
    const res = await fetch(`${URL}api/v1/membership-plan/add-plan`, {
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

export { addMembershipPlan };
