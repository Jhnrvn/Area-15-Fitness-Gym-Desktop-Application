import URL from "../constant/API_URL";
const helperUrl = "http://localhost:5000";

const waitForHelperReady = async (retries = 10, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(`${helperUrl}/status`);
      if (res.ok) {
        console.log(" Fingerprint helper is ready");
        return true;
      }
    } catch {
      console.log(" Waiting for helper...");
    }
    await new Promise((r) => setTimeout(r, delay));
  }
  throw new Error("Fingerprint helper did not start in time");
};

// Call enroll endpoint and wait for helper to be ready
const enrollFingerprint = async ({ signal }) => {
  await waitForHelperReady();

  const res = await fetch(`${helperUrl}/enroll`, { method: "POST", signal });
  const data = await res.json();
  return data;
};

// save fingerprint template to the database
const saveFingerprint = async ({ id, fingerprint }) => {
  try {
    const res = await fetch(`${URL}api/v1/biometric/enroll`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, fingerprint }),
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

const deleteFingerprint = async ({ id }, role) => {
  if (!id || role !== "Admin") {
    return {
      header: "Error!",
      message: "You are not authorized to perform this action",
      success: false,
    };
  }

  try {
    const res = await fetch(`${URL}api/v1/biometric/delete`, {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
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

// verify fingerprint
const verifyFingerprint = async ({ template, signal }) => {
  await waitForHelperReady();
  try {
    const res = await fetch(`${helperUrl}/verify`, {
      signal,
      method: "POST",
      body: JSON.stringify({ template }),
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

// get fingerprint
const getFingerprint = async ({ id, signal }) => {
  try {
    const res = await fetch(`${URL}api/v1/biometric/${id}`, {
      method: "GET",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      const message = await res.json();
      return message;
    }

    const message = await res.json();

    if (!message.template) return message;

    const response = await verifyFingerprint({
      template: message.template,
      signal,
    });

    return response;
  } catch (error) {
    return {
      header: "Error!",
      message: error.message,
      success: false,
    };
  }
};

export {
  waitForHelperReady,
  getFingerprint,
  enrollFingerprint,
  verifyFingerprint,
  saveFingerprint,
  deleteFingerprint,
};
