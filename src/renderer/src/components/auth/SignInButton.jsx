//store
import useStore from "../../store/global";
// components
import { ActionBtn } from "../ui/Buttons";
import Spinner from "../ui/Spinner.jsx";

const SignInButton = ({ loading }) => {
  // setter from store
  const setChangeForm = useStore((state) => state.setChangeForm);

  return (
    <>
      <div className="flex justify-between gap-3 px-10 pt-10">
        {/* show sign up form button */}
        <ActionBtn
          text={"SIGN UP"}
          onClick={setChangeForm}
          className="bg-gray-200 hover:bg-gray-300"
        />
        {/* login button  */}
        <ActionBtn
          text={loading ? "" : "SIGN IN"}
          type="submit"
          disabled={loading}
          className="bg-a15fg-black text-a15fg-yellow hover:bg-black"
        >
          {loading ? <Spinner className="fill-a15fg-yellow size-6" /> : null}
        </ActionBtn>
      </div>
    </>
  );
};

export default SignInButton;
