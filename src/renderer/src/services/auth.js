import URL from "../constant/API_URL";

// user register function handler
const registerUser = async (user) => {
  try {
    const res = await fetch(`${URL}api/v1/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(user),
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }
    const message = await res.json();
    return message;
  } catch (error) {
    return {
      header: "Oops...",
      success: false,
      message: "Something went wrong",
    };
  }
};

// user login function handler
const loginUser = async (user) => {
  try {
    const res = await fetch(`${URL}api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(user),
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }
    const message = await res.json();
    localStorage.setItem("token", message.token);
    return message;
  } catch (error) {
    return {
      header: "Oops...",
      success: false,
      message: "Something went wrong",
    };
  }
};

const changePassword = async (data) => {
  try {
    const res = await fetch(`${URL}api/v1/auth/change-password`, {
      method: "PATCH",

      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }
    const message = await res.json();
    return message;
  } catch (error) {
    return {
      header: "Oops...",
      success: false,
      message: "Something went wrong",
    };
  }
};

// forgot password
const forgotPassword = async (email) => {
  try {
    const res = await fetch(`${URL}api/v1/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email }),
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }
    const message = await res.json();
    return message;
  } catch (error) {
    return {
      header: "Oops...",
      success: false,
      message: "Something went wrong",
    };
  }
};

// reset password
const resetPassword = async (data) => {
  try {
    const res = await fetch(`${URL}api/v1/auth/reset-password`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }
    const message = await res.json();
    return message;
  } catch (error) {
    return {
      header: "Oops...",
      success: false,
      message: "Something went wrong",
    };
  }
};

export {
  registerUser,
  loginUser,
  changePassword,
  forgotPassword,
  resetPassword,
};
