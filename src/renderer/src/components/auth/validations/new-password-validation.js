const validation = (data) => {
  const { code, password, confirm_password } = data;

  if (!code || !password || !confirm_password) {
    return { all: "Please fill all the fields", isValid: false };
  }

  if (code.length < 6) {
    return { code: "Code must be at least 6 characters", isValid: false };
  }

  if (password.length < 8) {
    return {
      password: "Password must be at least 8 characters",
      isValid: false,
    };
  }

  if (password !== confirm_password) {
    return { confirm_password: "Passwords do not match", isValid: false };
  }

  return { code: "", password: "", confirm_password: "", isValid: true };
};

export default validation;
