// edit details form validation
// i: regular expression for email
const reGex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

const editMemberDetailsValidation = (info) => {
  if (info?.email) {
    if (!info?.email.match(reGex)) {
      return {
        header: "Error",
        message: "Please enter a valid email address",
        success: false,
      };
    }
  }

  const { firstName, lastName, age, gender, member_type } = info;
  if (!firstName || !lastName || !age || !gender || !member_type) {
    return {
      header: "Error",
      message: "Please fill all the required fields",
      success: false,
    };
  }

  return { success: true };
};

const compareDetails = (newInfo, oldInfo) => {
  const { firstName, lastName, age, gender, member_type } = oldInfo;
  const {
    firstName: nFirstName,
    lastName: nLastName,
    age: nAge,
    gender: nGender,
    member_type: nMember_type,
  } = newInfo;

  if (
    firstName !== nFirstName ||
    lastName !== nLastName ||
    age !== nAge ||
    gender !== nGender ||
    member_type !== nMember_type
  ) {
    return true;
  }
  console.log(newInfo?.email, oldInfo?.email);
  if (newInfo?.email !== oldInfo?.email) {
    return true;
  }

  return false;
};

export { editMemberDetailsValidation, compareDetails };
