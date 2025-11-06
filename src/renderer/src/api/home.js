import URL from "../constant/API_URL";

// admin update info
const updateAdminInfo = async (newInfo) => {
  try {
    const res = await fetch(`${URL}api/home/update-info`, {
      method: "PATCH",
      headers: {
        "authorization": `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json" },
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

// user sign out
const signOutUser = async () => {
  try {
    const res = await fetch(`${URL}api/home/logout`, {
      method: "GET",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (res.status === 401) {
      const message = await res.json();
      throw new Error(message.message);
    }

    if (!res.ok) {
      const message = await res.json();
      throw new Error(message.message);
    }

    return await res.json();
  } catch (error) {
    throw error;
  }
};

export { updateAdminInfo, signOutUser };
