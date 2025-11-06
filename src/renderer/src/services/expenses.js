import URL from "../constant/API_URL";

const addExpense = async (expense) => {
  try {
    if (!expense ) {
      return {
        header: "Error!",
        message: "You are not authorized to perform this action",
        success: false,
      };
    };

    const res = await fetch(`${URL}api/v1/expenses/`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(expense),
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

const deleteExpense = async (id) => {
  try {
    if (!id) {
      return {
        header: "Error!",
        message: "You are not authorized to perform this action",
        success: false,
      };
    }

    const res = await fetch(`${URL}api/v1/expenses/${id}`, {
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

export { addExpense, deleteExpense };
