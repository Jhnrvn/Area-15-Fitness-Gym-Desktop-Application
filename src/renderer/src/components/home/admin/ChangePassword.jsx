// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
// react icons
import { AiOutlineEyeInvisible, AiOutlineEye } from "react-icons/ai";
// validation
import { changePasswordValidation } from "./validation/validation";
// services
import { changePassword } from "../../../services/auth";

const ChangePasswordActionButtons = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // action from store
  const changePasswordForm = useStore((state) => state.changePasswordForm);
  const clearChangePasswordForm = useStore(
    (state) => state.clearChangePasswordForm,
  );
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);

  const changePasswordHandler = async () => {
    try {
      setLoading(true);

      const message = await changePassword(changePasswordForm);

      if (!message.success) {
        throw new Error(message.message);
      }

      setModal({
        header: "Success! ",
        message: message.message,
        success: true,
      });
      clearChangePasswordForm();
    } catch (error) {
      setModal({ header: "Error! ", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  const changePasswordPrompt = () => {
    const message = changePasswordValidation(changePasswordForm);

    if (!message.success) {
      return setModal(message);
    }

    setModal({
      header: "Update Password? ",
      message: "Are you sure you want to update your password? ",
      success: false,
    });
    setModalAction(() => changePasswordHandler());
  };

  return (
    <div className="flex justify-end">
      <div className="flex w-1/2 items-center justify-center gap-2">
        <ActionBtn
          text="Clear"
          type="button"
          onClick={clearChangePasswordForm}
          className="bg-red-500 text-sm text-white hover:bg-red-600"
        />
        <ActionBtn
          text={loading ? "" : "Update"}
          type="Button"
          onClick={changePasswordPrompt}
          disabled={loading}
          className="bg-a15fg-black text-sm text-white hover:bg-black"
        >
          {loading && <Spinner className="fill-a15fg-yellow size-6" />}
        </ActionBtn>
      </div>
    </div>
  );
};

const ChangePassword = () => {
  // show password state
  const [showPassword, setShowPassword] = useState(false);

  // state and action from store
  const changePasswordForm = useStore((state) => state.changePasswordForm);
  const setChangePasswordForm = useStore(
    (state) => state.setChangePasswordForm,
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="lastName">Current Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="current_password"
              name="current_password"
              value={changePasswordForm.current_password}
              onChange={(e) => setChangePasswordForm(e)}
              className="h-10 w-full rounded-sm border-2 border-gray-400 p-2 text-center text-sm"
            />
            {showPassword ? (
              <AiOutlineEye
                size={20}
                className="absolute top-1/4 right-3 cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <AiOutlineEyeInvisible
                size={20}
                className="absolute top-1/4 right-3 cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>
          <p className="text-sm text-gray-400">
            Please provide your current password{" "}
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="new_password">New Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="new_password"
              name="new_password"
              value={changePasswordForm.new_password}
              onChange={(e) => setChangePasswordForm(e)}
              className="h-10 w-full rounded-sm border-2 border-gray-400 p-2 text-center text-sm"
            />
            {showPassword ? (
              <AiOutlineEye
                size={20}
                className="absolute top-1/4 right-3 cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <AiOutlineEyeInvisible
                size={20}
                className="absolute top-1/4 right-3 cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>
          <p className="text-sm text-gray-400">
            Please provide your new password
          </p>
        </div>
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="confirm_password">Confirm Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="confirm_password"
              name="confirm_password"
              value={changePasswordForm.confirm_password}
              onChange={(e) => setChangePasswordForm(e)}
              className="h-10 w-full rounded-sm border-2 border-gray-400 p-2 text-center text-sm"
            />
            {showPassword ? (
              <AiOutlineEye
                size={20}
                className="absolute top-1/4 right-3 cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <AiOutlineEyeInvisible
                size={20}
                className="absolute top-1/4 right-3 cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>
          <p className="text-sm text-gray-400">Confirm your new password</p>
        </div>
      </div>
      <ChangePasswordActionButtons />
    </>
  );
};

export default ChangePassword;
