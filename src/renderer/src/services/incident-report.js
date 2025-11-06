import URL from "../constant/API_URL";

const createIncidentReport = async (incidentReport) => {
  try {
    if (!incidentReport) return;

    const res = await fetch(`${URL}api/v1/incident-report/`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(incidentReport),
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

const resolvedIncidentReport = async (id, role) => {
  try {
    if (!id || role !== "Admin") {
      return {
        header: "Error!",
        message: "You are not authorized to perform this action",
        success: false,
      };
    }
    const res = await fetch(`${URL}api/v1/incident-report/${id}`, {
      method: "PATCH",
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

const deleteIncidentReport = async (id, role) => {
  try {
    if (!id || role !== "Admin") {
      return {
        header: "Error!",
        message: "You are not authorized to perform this action",
        success: false,
      };
    }
    const res = await fetch(`${URL}api/v1/incident-report/${id}`, {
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

export { createIncidentReport, resolvedIncidentReport, deleteIncidentReport };
