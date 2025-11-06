import { FcGoogle } from "react-icons/fc";

const AlternativeLogin = () => {
  return (
    <>
      <div className="mt-5 flex flex-col gap-4">
        <div className="flex w-full items-center gap-2 px-10">
          <div className="w-full border"></div>
          <p className="px-2 text-center text-nowrap">or</p>
          <div className="w-full border"></div>
        </div>
        <div className="flex items-center justify-center gap-3 px-10">
          <button
            type="button"
            className="border-a15fg-black relative flex w-full cursor-not-allowed items-center gap-2 rounded-md border p-3 transition-colors duration-300 ease-in hover:bg-gray-100"
          >
            <FcGoogle className="absolute size-8" />
            <p className="w-full text-center text-sm">Continue with Google</p>
          </button>
        </div>
      </div>
    </>
  );
};

export default AlternativeLogin;
