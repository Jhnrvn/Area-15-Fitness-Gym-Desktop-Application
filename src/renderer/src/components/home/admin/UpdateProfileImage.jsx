// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import Spinner from "../../ui/Spinner";
// images
const profile1 =
  "https://res.cloudinary.com/di7rdsm0n/image/upload/v1760027120/profile_1_i3g7a5.png";
const profile2 =
  "https://res.cloudinary.com/di7rdsm0n/image/upload/v1760027120/profile_4_cn1ndp.png";
const profile3 =
  "https://res.cloudinary.com/di7rdsm0n/image/upload/v1760027120/profile_3_m7ep1f.png";
const profile4 =
  "https://res.cloudinary.com/di7rdsm0n/image/upload/v1760027120/profile_6_p1wwct.png";
const profile5 =
  "https://res.cloudinary.com/di7rdsm0n/image/upload/v1760027120/profile_2_ql1olk.png";
const profile6 =
  "https://res.cloudinary.com/di7rdsm0n/image/upload/v1760027120/profile_5_qjisn9.png";
// validation
import { newAvatarChecker } from "./validation/validation";
// services
import { updateUserAvatar } from "../../../services/user";

const Header = () => {
  return (
    <div className="mb-2 flex w-full flex-col gap-2 rounded-xs border border-blue-200 bg-blue-100 p-2">
      <h2 className="text-center text-sm font-semibold text-blue-700">
        Avatar
      </h2>
      <p className="text-center text-xs text-blue-700">
        Select an image to change your avatar.
      </p>
    </div>
  );
};

const CurrentProfilePicture = ({ profile }) => {
  return (
    <div className="col-span-2 flex flex-col items-center gap-5">
      <img src={profile} alt="user profile" className="size-35" />
      <Header />
    </div>
  );
};

const ProfilePictureSelection = ({ setUpdateAllowed }) => {
  // action from store (admin slice)
  const user = useStore((state) => state.user);
  const setAdminProfile = useStore((state) => state.setAdminProfile);

  const previewAvatar = (img) => {
    setAdminProfile(img);

    const isNewAvatar = newAvatarChecker(user.profile_picture, img);

    if (isNewAvatar) {
      setUpdateAllowed(true);
      return;
    }

    setUpdateAllowed(false);
  };

  return (
    <div className="col-span-3 flex flex-col items-center gap-5">
      <h2>Choose you avatar</h2>
      <div className="col-span-3 grid grid-cols-3 place-content-center place-items-center gap-5 p-2">
        <img
          src={profile1}
          alt="user profile"
          onClick={() => previewAvatar(profile1)}
          className="size-20 cursor-pointer"
        />
        <img
          src={profile2}
          alt="user profile"
          onClick={() => previewAvatar(profile2)}
          className="size-20 cursor-pointer"
        />
        <img
          src={profile3}
          alt="user profile"
          onClick={() => previewAvatar(profile3)}
          className="size-20 cursor-pointer"
        />
        <img
          src={profile4}
          alt="user profile"
          onClick={() => previewAvatar(profile4)}
          className="size-20 cursor-pointer"
        />
        <img
          src={profile5}
          alt="user profile"
          onClick={() => previewAvatar(profile5)}
          className="size-20 cursor-pointer"
        />
        <img
          src={profile6}
          alt="user profile"
          onClick={() => previewAvatar(profile6)}
          className="size-20 cursor-pointer"
        />
      </div>
    </div>
  );
};

const UpdateProfileBtns = ({ loading, setLoading, updateAllowed }) => {
  const adminProfile = useStore((state) => state.adminProfile);
  const setModal = useStore((state) => state.setModal);
  const resetAdminProfile = useStore((state) => state.resetAdminProfile);
  const setAdminUpdateInfoTrigger = useStore(
    (state) => state.setAdminUpdateInfoTrigger,
  );

  const saveNewAvatar = async () => {
    try {
      setLoading(true);
      const res = await updateUserAvatar(adminProfile);

      if (!res.success) {
        throw new Error(res.message);
      }

      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });

      setAdminUpdateInfoTrigger();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute right-5 bottom-5 flex gap-2">
      <button
        type="button"
        onClick={resetAdminProfile}
        className="w-20 cursor-pointer rounded-sm bg-red-500 py-2 text-xs text-white transition-colors duration-300 ease-in-out hover:bg-red-600"
      >
        Close
      </button>
      <button
        type="button"
        disabled={updateAllowed || loading}
        onClick={saveNewAvatar}
        className={`flex w-20 cursor-pointer items-center justify-center rounded-sm py-2 text-xs text-white transition-colors duration-300 ease-in-out ${updateAllowed ? "bg-emerald-800" : "bg-emerald-500 hover:bg-emerald-600"}`}
      >
        {loading ? <Spinner className="size-5 fill-white" /> : <p>Save</p>}
      </button>
    </div>
  );
};

const UpdateProfileImage = ({ profile }) => {
  // loading state
  const [updateAllowed, setUpdateAllowed] = useState(true);
  const [loading, setLoading] = useState(false);

  return (
    <section className="fixed top-0 left-0 z-40 flex h-full w-full items-center justify-center bg-black/40">
      <div className="w-full max-w-150">
        <AnimatedContent
          distance={0}
          direction="vertical"
          reverse={true}
          duration={0.3}
          ease="power3.out"
          initialOpacity={0.1}
          animateOpacity
          scale={1.1}
          threshold={0.3}
          delay={0}
        >
          <div className="flex h-90 w-150 flex-col gap-3 rounded-md bg-white p-5">
            <div className="grid grid-cols-5 gap-3">
              <CurrentProfilePicture profile={profile} />
              <ProfilePictureSelection
                loading={loading}
                setLoading={setLoading}
                setUpdateAllowed={setUpdateAllowed}
              />
              <UpdateProfileBtns
                loading={loading}
                setLoading={setLoading}
                updateAllowed={updateAllowed}
              />
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default UpdateProfileImage;
