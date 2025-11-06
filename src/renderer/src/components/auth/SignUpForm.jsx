// react hooks
import { useState, useEffect } from "react";
// store
import useStore from "../../store/global";
// components
import SignUpButton from "./SignUpButton";
// react icons
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { GoAlertFill } from "react-icons/go";
// validation
import validation from "./validations/signup-form-validation";
// api
import { registerUser } from "../../services/auth";

// show and hide password icon component
const ShowPassword = ({ props }) => {
  function showPasswordHandler() {
    props.setShowPassword((prev) => ({ ...prev, [props.id]: !prev[props.id] }));
  }
  return (
    <div className="absolute top-[55%] right-2 translate-y-[-50%]">
      {props.showPassword[props.id] ? (
        <AiOutlineEye
          className="size-5 cursor-pointer"
          onClick={showPasswordHandler}
        />
      ) : (
        <AiOutlineEyeInvisible
          className="size-5 cursor-pointer"
          onClick={showPasswordHandler}
        />
      )}
    </div>
  );
};

// user input field
const InputField = () => {
  // sign-up user data and sign-up user data setter from store
  const { userSignUp, setUserSignUp } = useStore((state) => state);
  const signUpFormErrors = useStore((state) => state.signUpFormErrors);
  const setShowTermsAndConditions = useStore(
    (state) => state.setShowTermsAndConditions,
  );
  // state for show password display
  const { password, confirmPassword } = userSignUp;
  const showIcon = {
    password: false,
    confirmPassword: false,
  };

  // state for checking user password if its not empty
  // check if the password or confirm password is not empty
  const [isNotEmpty, setIsNotEmpty] = useState(showIcon);
  useEffect(() => {
    if (password) {
      setIsNotEmpty((prev) => ({ ...prev, password: true }));
    } else {
      setIsNotEmpty((prev) => ({ ...prev, password: false }));
    }

    if (confirmPassword) {
      setIsNotEmpty((prev) => ({ ...prev, confirmPassword: true }));
    } else {
      setIsNotEmpty((prev) => ({ ...prev, confirmPassword: false }));
    }
  }, [password, confirmPassword]);

  // state for show password display
  const showPasswordValue = {
    password: false,
    confirmPassword: false,
  };
  const [showPassword, setShowPassword] = useState(showPasswordValue);

  // terms and conditions agreement handler
  const termsAndConditionsHandler = (e) => {
    e.stopPropagation();
    setUserSignUp(e);
  };
  return (
    <>
      <fieldset className="mt-5 flex flex-col gap-2 px-10">
        {/* email input */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="example@email.com"
            value={userSignUp.email}
            onChange={(e) => setUserSignUp(e)}
            className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
            autoComplete="on"
          />
          {signUpFormErrors?.all || signUpFormErrors?.email ? (
            <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
              <GoAlertFill />
              <p>{signUpFormErrors?.all || signUpFormErrors?.email}</p>
            </div>
          ) : null}
        </div>

        {/* password input */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="password">Password</label>
          <div className="relative flex">
            <input
              type={showPassword.password ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Enter your password"
              value={userSignUp.password}
              onChange={(e) => setUserSignUp(e)}
              className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
            />
            {isNotEmpty.password ? (
              <ShowPassword
                props={{ showPassword, setShowPassword, id: "password" }}
              />
            ) : null}
          </div>
          {signUpFormErrors?.all || signUpFormErrors?.password ? (
            <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
              <GoAlertFill />
              <p>{signUpFormErrors?.all || signUpFormErrors?.password}</p>
            </div>
          ) : null}
        </div>

        {/* confirm password input */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="password">Confirm Password</label>
          <div className="relative flex">
            <input
              type={showPassword.confirmPassword ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={userSignUp.confirmPassword}
              onChange={(e) => setUserSignUp(e)}
              className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
            />
            {isNotEmpty.confirmPassword ? (
              <ShowPassword
                props={{ showPassword, setShowPassword, id: "confirmPassword" }}
              />
            ) : null}
          </div>
          {signUpFormErrors?.all || signUpFormErrors?.confirmPassword ? (
            <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
              <GoAlertFill />
              <p>
                {signUpFormErrors?.all || signUpFormErrors?.confirmPassword}
              </p>
            </div>
          ) : null}
        </div>

        {/* terms and conditions */}
        <div>
          <div
            onClick={
              userSignUp.isAgree
                ? () => {}
                : () => setShowTermsAndConditions(true)
            }
            className="flex w-fit items-center gap-1"
          >
            <input
              type="checkbox"
              name="isAgree"
              checked={userSignUp.isAgree}
              onChange={
                userSignUp.isAgree
                  ? (e) => termsAndConditionsHandler(e)
                  : () => {}
              }
              className="accent-a15fg-yellow size-3 cursor-pointer"
            />
            <span className="cursor-pointer text-xs text-gray-500">
              I agree to the{" "}
              <span className="text-a15fg-yellow-dark font-semibold">
                terms
              </span>{" "}
              and{" "}
              <span className="text-a15fg-yellow-dark font-semibold">
                conditions
              </span>
            </span>
          </div>
          {signUpFormErrors?.isAgree ? (
            <div className="mt-1 flex items-center justify-center gap-2 text-xs text-red-500">
              <GoAlertFill />
              <p>{signUpFormErrors?.isAgree}</p>
            </div>
          ) : null}
        </div>
      </fieldset>
    </>
  );
};

// sign up form main component
const SignUpForm = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // state and setter from store
  const setChangeForm = useStore((state) => state.setChangeForm);
  const userSignUp = useStore((state) => state.userSignUp);
  const resetUserSignUp = useStore((state) => state.resetUserSignUp);
  const setSignUpFormErrors = useStore((state) => state.setSignUpFormErrors);
  const resetSignUpFormErrors = useStore(
    (state) => state.resetSignUpFormErrors,
  );
  const setAuthModal = useStore((state) => state.setAuthModal);

  const signUpFormHandler = async (e) => {
    e.preventDefault();
    const res = validation(userSignUp);
    resetSignUpFormErrors();
    setSignUpFormErrors(res);
    if (!res.isValid) return;

    if (res.isValid) {
      try {
        setLoading((prev) => !prev);
        const message = await registerUser(userSignUp);
        setAuthModal(message);

        if (message.success) {
          setAuthModal(message);
          resetUserSignUp();
          setChangeForm();
        }
      } catch (error) {
        setAuthModal({ header: "Error!", message: error.message });
        console.log(error);
      } finally {
        resetSignUpFormErrors();
        setLoading((prev) => !prev);
      }
    }
  };
  return (
    <form onSubmit={(e) => signUpFormHandler(e)}>
      <InputField />
      <SignUpButton loading={loading} />
    </form>
  );
};

export default SignUpForm;
