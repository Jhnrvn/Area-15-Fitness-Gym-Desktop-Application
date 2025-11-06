// state management
import useStore from "../store/global";
// authentication forms
import SignInForm from "../components/auth/SignInForm";
import SignUpForm from "../components/auth/SignUpForm";
import ForgotPasswordForm from "../components/auth/ForgotPasswordForm";
import NewPasswordForm from "../components/auth/NewPasswordForm";
import logo from "../assets/imgs/A15FG_icon.png";
import runningMan from "../assets/imgs/running_man.svg";
// components
import { Modal } from "../components/ui/Modals";
// image
import fitSync_Icon from "../assets/imgs/fitSync_white.png";

const TagLine = () => {
  return (
    <div className="absolute bottom-5 left-10 flex gap-4">
      <div className="flex gap-2">
        <div className="bg-a15fg-yellow h-15 w-5 -skew-x-25"></div>
        <div className="bg-a15fg-yellow h-15 w-5 -skew-x-25"></div>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-white">HEY FITNESS BOSS!</h2>
        <p className="text-a15fg-yellow relative right-2 text-lg">
          Ready to train and manage?
        </p>
      </div>
    </div>
  );
};

// Area 15 fitness Gym Logo
const Area15logo = () => {
  return (
    <>
      <div className="flex w-full items-center justify-center p-5">
        <img src={logo} alt="Area 15 Fitness Gym Logo" className="size-15" />
        <div className="">
          <h2 className="text-2xl leading-7 font-bold tracking-wide">
            AREA 15
          </h2>
          <p className="text-base font-light">FITNESS GYM</p>
        </div>
      </div>
    </>
  );
};

const AuthPage = () => {
  const changeForm = useStore((state) => state.changeForm);
  const showNewPasswordForm = useStore((state) => state.showNewPasswordForm);
  const showForgotPasswordForm = useStore(
    (state) => state.showForgotPasswordForm,
  );
  const authModal = useStore((state) => state.authModal);

  const headerText = {
    SignInHeaderText: "Welcome back",
    SignUpHeaderText: "Create Account",
  };

  return (
    <div className="flex h-screen">
      <div className="relative h-screen w-full overflow-hidden bg-[url(../imgs/background.svg)] bg-cover bg-center bg-no-repeat bg-origin-border p-10">
        <img
          src={runningMan}
          alt=""
          className="3xl:-right-20 3xl:size-240 absolute top-[50%] -right-15 size-140 -translate-y-[50%] xl:size-180"
        />
        <TagLine />
      </div>
      <div className="flex w-200 flex-col overflow-hidden bg-white">
        {authModal ? <Modal message={authModal} /> : null}

        <div className="flex h-full flex-col justify-between">
          <div className="flex h-full w-full flex-col items-center justify-center">
            <div className="flex w-full items-center py-5">
              <img
                src={fitSync_Icon}
                alt="FitSync_Icon"
                className="mx-auto size-25"
              />
            </div>
            <div className="w-full px-10">
              {showForgotPasswordForm ? (
                <>
                  {showNewPasswordForm ? (
                    <NewPasswordForm />
                  ) : (
                    <ForgotPasswordForm />
                  )}
                </>
              ) : (
                <>
                  <h3 className="text-center text-3xl">
                    {changeForm
                      ? headerText.SignInHeaderText
                      : headerText.SignUpHeaderText}
                  </h3>
                  <p className="text-center text-sm text-gray-600">
                    {changeForm
                      ? "Let's power up the gym!"
                      : "Sign up to manage the gym"}
                  </p>

                  {changeForm ? <SignInForm /> : <SignUpForm />}
                </>
              )}
            </div>
          </div>
          <Area15logo />
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
