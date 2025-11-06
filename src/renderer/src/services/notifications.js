import URL from "../constant/API_URL";

const readNotifications = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/notifications/read/${id}`, {
      method: "PATCH",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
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

export { readNotifications };
