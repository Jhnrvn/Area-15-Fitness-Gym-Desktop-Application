// react hooks
import { useState } from "react";
// store
import useStore from "../../store/global";
// components
import { ActionBtn } from "../ui/Buttons";
import Spinner from "../ui/Spinner";
// react icons
import { GoAlertFill } from "react-icons/go";
// validation
import validation from "./validations/forgot-password-validation";
// services
import { forgotPassword } from "../../services/auth";

const ForgotPasswordForm = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // action from store (auth slice)
  const setShowForgotPasswordForm = useStore(
    (state) => state.setShowForgotPasswordForm,
  );
  const forgotPasswordEmail = useStore((state) => state.forgotPasswordEmail);
  const setForgotPasswordEmail = useStore(
    (state) => state.setForgotPasswordEmail,
  );
  const forgotPasswordError = useStore((state) => state.forgotPasswordError);
  const setForgotPasswordError = useStore(
    (state) => state.setForgotPasswordError,
  );
  const resetForgotPasswordError = useStore(
    (state) => state.resetForgotPasswordError,
  );
  const setShowNewPasswordForm = useStore(
    (state) => state.setShowNewPasswordForm,
  );
  const setNewPasswordEmail = useStore((state) => state.setNewPasswordEmail);
  const setAuthModal = useStore((state) => state.setAuthModal);

  const forgotPasswordHandler = async (e) => {
    e.preventDefault();

    const res = validation(forgotPasswordEmail);
    if (!res.isValid) {
      return setForgotPasswordError(res);
    }
    resetForgotPasswordError();

    try {
      setLoading(true);
      const message = await forgotPassword(forgotPasswordEmail);
      if (!message.success) {
        const error = new Error(message.message);
        error.header = message.header;
        throw error;
      }
      setAuthModal(message);
      setNewPasswordEmail(forgotPasswordEmail);
      setShowNewPasswordForm();
    } catch (error) {
      setAuthModal({ header: "Error", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-5 px-10"
      onSubmit={(e) => forgotPasswordHandler(e)}
    >
      <div className="flex flex-col gap-1">
        <h3 className="text-center text-3xl">Forgot password?</h3>
        <p className="text-center text-sm text-gray-600">
          No worries, we'll send you reset instructions
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={forgotPasswordEmail}
          onChange={(e) => setForgotPasswordEmail(e)}
          autoComplete="on"
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        {forgotPasswordError?.email ? (
          <div className="mt-1 flex items-center gap-2 text-xs text-red-500">
            <GoAlertFill />
            <p>{forgotPasswordError?.email}</p>
          </div>
        ) : null}
      </div>

      <ActionBtn
        text={loading ? "" : "Confirm"}
        type="submit"
        disabled={loading}
        className="bg-a15fg-black text-a15fg-yellow hover:bg-black"
      >
        {loading ? <Spinner className="fill-a15fg-yellow size-6" /> : null}
      </ActionBtn>
      <div className="w-full text-center">
        <a
          onClick={setShowForgotPasswordForm}
          className="hover:text-a15fg-yellow-dark cursor-pointer text-sm text-gray-500 underline underline-offset-2 transition-colors duration-300 ease-in-out"
        >
          Back To Sign In
        </a>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
