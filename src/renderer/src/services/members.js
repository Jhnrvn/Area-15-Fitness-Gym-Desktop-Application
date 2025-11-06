import URL from "../constant/API_URL";

// delete attendance
const deleteAttendance = async (id) => {
  try {
    const res = await fetch(`${URL}api/members/attendance/delete`, {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ id }),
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

const changeMembershipPlan = async ({
  transaction,
  id,
  plan,
  discount_rate,
}) => {
  try {
    const res = await fetch(`${URL}api/members/change-plan`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        transaction_id: transaction,
        id,
        plan,
        discount_rate,
      }),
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

export { deleteAttendance, changeMembershipPlan };
