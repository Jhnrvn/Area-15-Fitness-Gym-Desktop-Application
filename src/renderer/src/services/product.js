import URL from "../constant/API_URL";

/**
 * function to add new product
 *
 * @async
 * @param {*} product - contains product details
 * @returns {unknown}
 */
const addProduct = async (product) => {
  if (!product) return;

  try {
    const res = await fetch(`${URL}api/v1/products/`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(product),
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

/**
 * function to buy gym product
 *
 * @async
 * @param {*} product - contains the transaction details
 * @returns {unknown}
 */
const buyGymProduct = async (product) => {
  try {
    const res = await fetch(`${URL}api/v1/products/buy/${product.product_id}`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(product),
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

const restockProducts = async (product) => {
  try {
    const res = await fetch(
      `${URL}api/v1/products/restock/${product.product_id}`,
      {
        method: "PATCH",
        headers: {
          authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ quantity: product.quantity }),
      },
    );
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

const modifyStocks = async (product) => {
  try {
    const res = await fetch(
      `${URL}api/v1/products/modify/${product.product_id}`,
      {
        method: "PATCH",
        headers: {
          authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ quantity: product.quantity }),
      },
    );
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

const confirmOrder = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/products/order/confirm`, {
      method: "PATCH",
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

const cancelOrder = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/products/order/cancel`, {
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

const updateProducts = async (product) => {
  try {
    const res = await fetch(`${URL}api/v1/products/`, {
      method: "PUT",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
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

const deleteProduct = async (id) => {
  try {
    const res = await fetch(`${URL}api/v1/products/${id}`, {
      method: "DELETE",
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
    return message;
  } catch (error) {
    return {
      header: "Error!",
      message: error.message,
      success: false,
    };
  }
};

export {
  addProduct,
  buyGymProduct,
  restockProducts,
  modifyStocks,
  confirmOrder,
  cancelOrder,
  updateProducts,
  deleteProduct,
};
