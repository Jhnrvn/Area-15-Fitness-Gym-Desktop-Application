import URL from "../constant/API_URL";

const approveReview = async ({ id }) => {
  if (!id) return;

  try {
    const res = await fetch(`${URL}api/v1/reviews/approve/${id}`, {
      method: "PUT",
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

const removeReview = async ({ id }) => {
  if (!id) return;

  try {
    const res = await fetch(`${URL}api/v1/reviews/remove/${id}`, {
      method: "PUT",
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

const deleteReview = async ({ id }) => {
  if (!id) return;

  try {
    const res = await fetch(`${URL}api/v1/reviews/${id}`, {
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

export { approveReview, removeReview, deleteReview };
