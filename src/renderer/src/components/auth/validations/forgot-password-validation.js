// regular expression for email
const reGex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

const validation = (email) => {
  if (!email) {
    return { email: "Please fill all the fields", isValid: false };
  }

  if (!email.match(reGex)) {
    return { email: "Please enter a valid email address", isValid: false };
  }

  return { email: "", isValid: true };
};

export default validation;
