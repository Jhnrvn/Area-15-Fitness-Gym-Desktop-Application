// regular expression for email
const reGex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

const validation = (userData) => {
  const { email, password, confirmPassword, isAgree } = userData;

  if (!email || !password || !confirmPassword) {
    return { all: "Please fill all the fields", isValid: false };
  }

  if (!email.match(reGex)) {
    return { email: "Please enter a valid email address", isValid: false };
  }

  if (password.length < 8) {
    return {
      password: "Password must be at least 8 characters",
      isValid: false,
    };
  }

  if (password !== confirmPassword) {
    return { confirmPassword: "Passwords do not match", isValid: false };
  }

  if (!isAgree) {
    return {
      isAgree: "Please agree to our terms and conditions",
      isValid: false,
    };
  }

  return {
    email: "",
    password: "",
    confirmPassword: "",
    isAgree: "",
    isValid: true,
  };
};

export default validation;