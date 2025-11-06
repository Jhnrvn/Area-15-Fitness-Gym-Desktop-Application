const renewMembershipValidation = (values, memberships) => {
  const { plan, discount_rate } = values;

  const membership = memberships.find((item) => {
    return item._id === plan;
  });

  if (!membership)
    return {
      header: "Error",
      message: "Membership plan not found. Choose a valid membership plan",
      success: false,
    };

  // checks if all required fields are filled
  if (!plan || !discount_rate.toString()) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }

  return { header: "", message: "", success: true };
};

const changeMembershipValidation = (values, memberships) => {
  const { plan, discount_rate } = values;

  const membership = memberships.find((item) => {
    return item._id === plan;
  });

  if (!membership)
    return {
      header: "Error",
      message: "Membership plan not found. Choose a valid membership plan",
      success: false,
    };

  if (!plan || !discount_rate) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }

  return { header: "", message: "", success: true };
};

export { renewMembershipValidation, changeMembershipValidation };
