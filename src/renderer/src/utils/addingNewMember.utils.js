/**
 * @description function that return the membership plan name of the selected  membership plan
 * @param {string} id
 * @param {array} memberships
 * @returns {string} planName
 */
const showPlanName = (id, memberships) => {
  const planName = memberships.find((plan) => plan._id === id)?.plan_name;
  return planName;
};

/**
 * @description function that return the price of the membership plan
 * @param {string} id
 * @param {array} memberships
 * @returns {number} planPrice
 */
const showPlanPrice = (id, memberships) => {
  const planPrice = memberships.find((plan) => plan._id === id)?.plan_price;

  return planPrice;
};

/**
 * @description function that return the discount rate and the subtracted amount
 * @param {object} member
 * @param {array} memberships
 * @returns {object} discountRate and subtractedAmount
 */
const showDiscountRate = (member, memberships) => {
  const membership = memberships.find((plan) => {
    return plan._id === member.plan;
  });

  return {
    percentage: Number(member.discount_rate) * 100,
    subtractedAmount: membership?.plan_price * Number(member?.discount_rate),
  };
};

/**
 * @description function that return the total price that the member need to pay
 * @param {object} member
 * @param {array} memberships
 * @returns {number} totalPrice
 */
const showTotalPrice = (member, memberships) => {
  const discountRate = Number(member.discount_rate);

  const planPrice = memberships.find((plan) => {
    return plan._id === member.plan;
  })?.plan_price;

  if (discountRate === 0) {
    return planPrice;
  }

  const totalPrice = planPrice - planPrice * discountRate;

  return totalPrice;
};

export { showPlanName, showPlanPrice, showDiscountRate, showTotalPrice };
