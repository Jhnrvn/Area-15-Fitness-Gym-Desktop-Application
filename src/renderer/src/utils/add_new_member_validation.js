// regular expression for email validation
const reGex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

const AddNewMemberValidation = (newMemberData) => {
  const {
    firstName,
    lastName,
    age,
    email,
    gender,
    member_type,
    plan,
    discount_rate,
  } = newMemberData;

  // checks if all required fields are filled
  if (
    !firstName ||
    !lastName ||
    !age ||
    !gender ||
    !member_type ||
    !plan ||
    !discount_rate
  ) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }

  // checks if age is 14 years or older
  if (age < 14 || age > 100) {
    return {
      header: "Error",
      message: "Age must be between 14 and 100",
      success: false,
    };
  }

  // checks if email is valid
  if (email !== "" && !email.match(reGex)) {
    return {
      header: "Error",
      message: "Please provide a valid email address",
      success: false,
    };
  }

  return { header: "", message: "", success: true };
};

export default AddNewMemberValidation;
