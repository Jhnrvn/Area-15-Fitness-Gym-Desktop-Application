// react hooks
import { useState } from "react";
// store
import useStore from "../../store/global";
// components
import { ActionBtn } from "../ui/Buttons";
import Spinner from "../ui/Spinner";
// react icons
import { AiOutlineEyeInvisible, AiOutlineEye } from "react-icons/ai";
import { GoAlertFill } from "react-icons/go";
// validation
import validation from "./validations/new-password-validation";
// services
import { resetPassword } from "../../services/auth";

const NewPasswordForm = () => {
  // loading state
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // state from store (auth slice)
  const resetForgotPasswordEmail = useStore(
    (state) => state.resetForgotPasswordEmail,
  );
  const newPasswordInput = useStore((state) => state.newPasswordInput);
  const setNewPasswordInput = useStore((state) => state.setNewPasswordInput);
  const setShowForgotPasswordForm = useStore(
    (state) => state.setShowForgotPasswordForm,
  );
  const newPasswordInputError = useStore(
    (state) => state.newPasswordInputError,
  );

  const setNewPasswordInputError = useStore(
    (state) => state.setNewPasswordInputError,
  );
  const setShowNewPasswordForm = useStore(
    (state) => state.setShowNewPasswordForm,
  );
  const resetNewPasswordInput = useStore(
    (state) => state.resetNewPasswordInput,
  );
  const resetNewPasswordInputError = useStore(
    (state) => state.resetNewPasswordInputError,
  );
  const setAuthModal = useStore((state) => state.setAuthModal);

  // reset password handler
  const resetPasswordHandler = async (e) => {
    e.preventDefault();

    const res = validation(newPasswordInput);
    if (!res.isValid) {
      return setNewPasswordInputError(res);
    }
    resetNewPasswordInputError();

    try {
      setLoading(true);

      const message = await resetPassword(newPasswordInput);

      if (!message.success) {
        const error = new Error(message.message);
        error.header = message.header;
        throw error;
      }

      resetForgotPasswordEmail();
      resetNewPasswordInput();
      setShowNewPasswordForm();
      setShowForgotPasswordForm();
      setAuthModal(message);
    } catch (error) {
      setAuthModal({ header: "Error", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-2 px-10"
      onSubmit={(e) => resetPasswordHandler(e)}
    >
      <div className="flex flex-col gap-1">
        <h3 className="text-center text-3xl">Forgot password?</h3>
        <p className="text-center text-sm text-gray-600">
          No worries, we'll send you reset instructions
        </p>
      </div>

      {/* code */}
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="code">Code</label>
        <input
          type="text"
          id="code"
          name="code"
          placeholder="Enter your code"
          value={newPasswordInput.code}
          onChange={(e) => setNewPasswordInput(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        {newPasswordInputError?.all || newPasswordInputError?.code ? (
          <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
            <GoAlertFill />
            <p>{newPasswordInputError?.all || newPasswordInputError?.code}</p>
          </div>
        ) : null}
      </div>

      {/* new password */}
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="password">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            placeholder="Enter your password"
            value={newPasswordInput.password}
            onChange={(e) => setNewPasswordInput(e)}
            className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          />
          <div className="absolute top-1/2 right-2 -translate-y-[50%] cursor-pointer">
            {showPassword ? (
              <AiOutlineEye
                className="size-5 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              />
            ) : (
              <AiOutlineEyeInvisible
                className="size-5 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              />
            )}
          </div>
        </div>
        {newPasswordInputError?.all || newPasswordInputError?.password ? (
          <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
            <GoAlertFill />
            <p>
              {newPasswordInputError?.all || newPasswordInputError?.password}
            </p>
          </div>
        ) : null}
      </div>

      {/* confirm password */}
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="confirm_password">Confirm Password</label>
        <div className="relative flex">
          <input
            type={showPassword ? "text" : "password"}
            id="confirm_password"
            name="confirm_password"
            placeholder="Enter your password"
            value={newPasswordInput.confirm_password}
            onChange={(e) => setNewPasswordInput(e)}
            className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          />
          <div className="absolute top-1/2 right-2 -translate-y-[50%] cursor-pointer">
            {showPassword ? (
              <AiOutlineEye
                className="size-5 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              />
            ) : (
              <AiOutlineEyeInvisible
                className="size-5 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              />
            )}
          </div>
        </div>
        {newPasswordInputError?.all ||
        newPasswordInputError?.confirm_password ? (
          <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
            <GoAlertFill />
            <p>
              {newPasswordInputError?.all ||
                newPasswordInputError?.confirm_password}
            </p>
          </div>
        ) : null}
      </div>
      <ActionBtn
        text={loading ? "" : "Confirm"}
        type="submit"
        disabled={loading}
        className="bg-a15fg-black text-a15fg-yellow mt-5 hover:bg-black"
      >
        {loading ? <Spinner className="fill-a15fg-yellow size-6" /> : null}
      </ActionBtn>
      <div className="w-full text-center">
        <a
          onClick={setShowNewPasswordForm}
          className="hover:text-a15fg-yellow-dark cursor-pointer text-sm text-gray-500 underline underline-offset-2 transition-colors duration-300 ease-in-out"
        >
          Back
        </a>
      </div>
    </form>
  );
};

export default NewPasswordForm;
