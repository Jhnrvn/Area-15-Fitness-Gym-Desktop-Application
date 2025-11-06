import URL from "../constant/API_URL";

const updateUserAvatar = async (data) => {
  try {
    const res = await fetch(`${URL}api/home/update-avatar`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ avatar: data }),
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

export { updateUserAvatar };
