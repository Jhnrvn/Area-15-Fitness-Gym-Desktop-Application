const actionColor = (action) => {
  if (!action) return "-";

  if (
    action === "LOGIN" ||
    action === "ADD" ||
    action === "TIME IN" ||
    action === "SELL" ||
    action === "RESTOCK" ||
    action === "UNARCHIVE" ||
    action === "APPROVE" ||
    action === "CONFIRM" ||
    action === "RESOLVE"
  ) {
    return "text-emerald-600";
  }

  if (action === "UPDATE") {
    return "text-yellow-500";
  }

  if (
    action === "LOGOUT" ||
    action === "DELETE" ||
    action === "TIME OUT" ||
    action === "ARCHIVE" ||
    action === "EXPENSE" ||
    action === "REMOVE" ||
    action === "CANCEL" ||
    action === "REPORT"
  ) {
    return "text-red-600";
  }
};

const memberName = (name) => {
  if (!name) {
    return "-";
  }

  return `${name.firstName} ${name.lastName}`;
};

const planName = (plan) => {
  if (!plan) {
    return "-";
  }

  return plan.plan_name;
};

const productName = (product) => {
  if (!product) {
    return "-";
  }

  return product.product_name;
};

const totalAmount = (amount, status) => {
  if (!amount) {
    return "-";
  }

  if (status === false)
    return `- ₱ ${amount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;

  return `+ ₱ ${amount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;
};

export { actionColor, memberName, planName, productName, totalAmount };
