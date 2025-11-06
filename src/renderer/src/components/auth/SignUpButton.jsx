// store
import useStore from "../../store/global";
// components
import { ActionBtn } from "../ui/Buttons";
import Spinner from "../ui/Spinner";

const SignUpButton = ({ loading }) => {
  // setter from store
  const setChangeForm = useStore((state) => state.setChangeForm);

  return (
    <>
      <div className="flex justify-between gap-3 p-10">
        {/* show sign in form button */}
        <ActionBtn
          text={"LOGIN"}
          onClick={setChangeForm}
          className="bg-gray-200 hover:bg-gray-300"
        />
        {/* sign up button */}
        <ActionBtn
          text={loading ? "" : "SIGN UP"}
          type="submit"
          disabled={loading}
          className="bg-a15fg-black text-a15fg-yellow hover:bg-black"
        >
          {loading && <Spinner className="fill-a15fg-yellow size-6" />}
        </ActionBtn>
      </div>
    </>
  );
};

export default SignUpButton;
