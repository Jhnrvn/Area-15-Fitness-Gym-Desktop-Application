// react hooks
import { useState, useEffect } from "react";
// react router
import { useNavigate } from "react-router";
// store
import useStore from "../../store/global";
// components
import SignInButton from "./SignInButton";
// react icons
import { AiOutlineEyeInvisible, AiOutlineEye } from "react-icons/ai";
import { GoAlertFill } from "react-icons/go";
// validation
import validation from "./validations/signin-form-validation";
// api
import { loginUser } from "../../services/auth";

// show and hide password icon component
const ShowPassword = ({ props }) => {
  function showPasswordHandler() {
    props.setShowPassword((prev) => !prev);
  }
  return (
    <div className="absolute top-[55%] right-2 translate-y-[-50%]">
      {props.showPassword ? (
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

// const user input field
const InputField = () => {
  // input user data and user data setter from store
  const setShowForgotPasswordForm = useStore(
    (state) => state.setShowForgotPasswordForm,
  );
  const signInFormErrors = useStore((state) => state.signInFormErrors);
  const userSignIn = useStore((state) => state.userSignIn);
  const setUserSignIn = useStore((state) => state.setUserSignIn);
  // state for checking user password if its not empty
  const [isPasswordEmpty, setIsPasswordEmpty] = useState(false);

  // check if password is not empty
  useEffect(() => {
    if (userSignIn.password) {
      setIsPasswordEmpty(true);
    } else {
      setIsPasswordEmpty(false);
    }
  }, [userSignIn.password]);

  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <fieldset className="mt-5 flex flex-col gap-3 px-10">
        {/* username input */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={userSignIn.email}
            onChange={(e) => setUserSignIn(e)}
            autoComplete="on"
            className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          />
          {signInFormErrors?.all || signInFormErrors?.email ? (
            <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
              <GoAlertFill />
              <p>{signInFormErrors?.all || signInFormErrors?.email}</p>
            </div>
          ) : null}
        </div>
        {/* password input */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="password">Password</label>
          <div className="relative flex">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Enter your password"
              onChange={(e) => setUserSignIn(e)}
              value={userSignIn.password}
              className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
            />
            {isPasswordEmpty ? (
              <ShowPassword props={{ showPassword, setShowPassword }} />
            ) : null}
          </div>
          {signInFormErrors?.all || signInFormErrors?.password ? (
            <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
              <GoAlertFill />
              <p>{signInFormErrors?.all || signInFormErrors?.password}</p>
            </div>
          ) : null}
        </div>
        <div className="flex justify-between">
          <div className="flex items-center gap-1">
            <input
              type="checkbox"
              name="rememberMe"
              id="rememberMe"
              onChange={(e) => setUserSignIn(e)}
              checked={userSignIn.rememberMe}
              className="accent-a15fg-yellow size-3 cursor-pointer"
            />
            <label htmlFor="rememberMe" className="text-sm">
              Remember email
            </label>
          </div>

          {/* forgot password */}
          <a
            onClick={setShowForgotPasswordForm}
            className="hover:text-a15fg-yellow-dark cursor-pointer text-sm text-gray-500 underline underline-offset-2 transition-colors duration-300 ease-in-out"
          >
            Forgot Password?
          </a>
        </div>
      </fieldset>
    </>
  );
};

// sign in form main component
const SignInForm = () => {
  // function to redirect the user to admin
  const navigate = useNavigate();

  // loading state
  const [loading, setLoading] = useState(false);

  // state and setter from store
  const userSignIn = useStore((state) => state.userSignIn);
  const setSignInFormErrors = useStore((state) => state.setSignInFormErrors);
  const resetSignInFormErrors = useStore(
    (state) => state.resetSignInFormErrors,
  );
  const resetUserSignIn = useStore((state) => state.resetUserSignIn);
  const resetPassword = useStore((state) => state.resetPassword);
  const setAuthModal = useStore((state) => state.setAuthModal);

  // submit sign in form handler
  const signInFormHandler = async (e) => {
    e.preventDefault();

    // checks if the user input is all valid
    const res = validation(userSignIn);
    resetSignInFormErrors();
    setSignInFormErrors(res);
    if (!res.isValid) return;

    try {
      setLoading((prev) => !prev);
      const message = await loginUser(userSignIn);

      if (!message.success) {
        const error = new Error(message.message);
        error.header = message.header;
        throw error;
      }

      if (!userSignIn.rememberMe) {
        resetUserSignIn();
      }
      resetPassword();
      resetSignInFormErrors();

      // redirect user to dashboard if login is successful
      return navigate("/dashboard");
    } catch (error) {
      setAuthModal({
        header: error.header,
        message: error.message,
        success: false,
      });
    } finally {
      setLoading((prev) => !prev);
    }
  };
  return (
    <form onSubmit={(e) => signInFormHandler(e)}>
      <InputField />
      <SignInButton loading={loading} />
    </form>
  );
};

export default SignInForm;
