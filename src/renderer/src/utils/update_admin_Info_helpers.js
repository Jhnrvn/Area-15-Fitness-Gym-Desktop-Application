// regular expression for email
const reGex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

// function that checks if all the required fields are filled and valid
// todo: improve the validation
const formValidation = (admin) => {
  const { firstName, lastName, email } = admin;
  if (!firstName || !lastName || !email) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }

  if (!email.match(reGex)) {
    return {
      header: "Error",
      message: "Please enter a valid email address",
      success: false,
    };
  }

  return { success: true };
};

// function that checks if the new info is the same as the old info. Allow sending update req if the info is different
const compareInfo = (newInfo, oldInfo) => {
  const { name, email } = oldInfo;
  const { firstName, lastName } = name;
  const { firstName: nFirstName, lastName: nLastName, email: nEmail } = newInfo;

  if (nFirstName === firstName && nLastName === lastName && nEmail === email) {
    return false;
  }

  return true;
};

export { formValidation, compareInfo };
