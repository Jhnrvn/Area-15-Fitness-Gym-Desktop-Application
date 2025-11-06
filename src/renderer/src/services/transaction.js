import URL from "../constant/API_URL";

//  cancel membership
const cancelMembershipTransaction = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/transactions/membership/delete`, {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ transaction_id: id }),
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

//  cancel product payment
const cancelProductPaymentTransaction = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/transactions/product/delete`, {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ transaction_id: id }),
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

export { cancelMembershipTransaction, cancelProductPaymentTransaction };
