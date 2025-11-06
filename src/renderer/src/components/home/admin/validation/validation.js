const newAvatarChecker = (currentAvatar, newAvatar) => {
  if (currentAvatar === newAvatar) {
    return true;
  }
  return false;
};

const changePasswordValidation = (data) => {
  const { current_password, new_password, confirm_password } = data;

  if (!current_password || !new_password || !confirm_password) {
    return {
      header: "Oops...!",
      message: "Please fill all the fields",
      success: false,
    };
  }

  if (current_password.length < 8) {
    return {
      header: "Oops...!",
      message: "Password must be at least 8 characters",
      success: false,
    };
  }

  if (new_password.length < 8) {
    return {
      header: "Oops...!",
      message: "Password must be at least 8 characters",
      success: false,
    };
  }

  if (current_password === new_password) {
    return {
      header: "Oops...!",
      message: "New password is the same as the current password",
      success: false,
    };
  }

  if (new_password !== confirm_password) {
    return {
      header: "Oops...!",
      message: "Passwords do not match",
      success: false,
    };
  }

  return { header: "", message: "", success: true };
};

export { newAvatarChecker, changePasswordValidation };
