// react hooks
import { useState } from "react";
// react router
import { Link, useNavigate } from "react-router";
// store
import useStore from "../../../store/global";
// component
import ProfileImage from "./ProfileImage";
// react icons
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { FiUser } from "react-icons/fi";
import { VscBell } from "react-icons/vsc";
import { AiOutlineLogout } from "react-icons/ai";
// api
import { signOutUser } from "../../../api/home";

const SignOutBtn = () => {
  // react router hook
  const navigate = useNavigate();

  // state and setter from store
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const resetUser = useStore((state) => state.resetUser);
  const resetNewUserInfo = useStore((state) => state.resetNewUserInfo);
  const clearMembersList = useStore((state) => state.clearMembersList);
  const clearMemberships = useStore((state) => state.clearMemberships);

  // sign out handler
  async function signOutHandler() {
    try {
      const res = await signOutUser();

      if (!res.success) {
        throw new Error(res.message);
      }
    } catch (error) {
      navigate("/error");
      setModal({
        success: false,
        header: "Something went wrong",
        message: error.message,
      });
    } finally {
      navigate("/");
      localStorage.clear("token");
      resetUser();
      resetNewUserInfo();
      clearMembersList();
      clearMemberships();
    }
  }

  // function to show sign out modal
  function actionHandler(e) {
    if (e.target.tagName !== undefined) {
      setModal({
        success: false,
        header: "Sign Out",
        message: "Are you sure you want to sign out?",
      });
      setModalAction(() => {
        signOutHandler();
      });
    }
  }

  return (
    <div
      onClick={(e) => actionHandler(e)}
      className="mt-5 border-t border-gray-300 p-1"
    >
      <button type="button" className="w-full cursor-pointer">
        <li className="flex items-center gap-4 rounded-sm p-2 px-4 transition-colors duration-300 ease-in hover:bg-gray-100">
          <AiOutlineLogout className="text-red-500" />
          <p className="text-sm text-red-500">Sign Out</p>
        </li>
      </button>
    </div>
  );
};

const DropdownBody = () => {
  const notifications = useStore((state) => state.notifications);
  const unRead = notifications.filter((item) => item.isRead === false).length;

  return (
    <div className="absolute top-15 -right-2 min-h-30 w-70 rounded-sm border-1 border-gray-300 bg-white shadow">
      <ProfileImage />
      <ul className="p-1">
        <Link to="/profile">
          <li className="flex items-center gap-4 rounded-sm p-2 px-4 transition-colors duration-300 ease-in hover:bg-gray-100">
            <FiUser />
            <p className="text-sm text-gray-700">Profile</p>
          </li>
        </Link>
        <Link to="/notifications">
          <li className="flex items-center gap-4 rounded-sm p-2 px-4 transition-colors duration-300 ease-in hover:bg-gray-100">
            <VscBell />
            <p className="w-full text-sm text-gray-700">Notification</p>
            {unRead > 0 && (
              <span className="ml-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                {unRead}
              </span>
            )}
          </li>
        </Link>
      </ul>

      {/* sign out buttons */}
      <SignOutBtn />
    </div>
  );
};

const UserProfile = () => {
  const user = useStore((state) => state.user);
  const notifications = useStore((state) => state.notifications);

  // state for show dropdown
  const [showDropdown, setShowDropdown] = useState(false);
  function dropdownHandler(e) {
    if (e.target.tagName !== undefined) {
      setShowDropdown(!showDropdown);
    }
  }

  return (
    <div
      onClick={(e) => dropdownHandler(e)}
      className="flex h-full cursor-pointer items-center gap-2 transition-colors duration-300 ease-in hover:bg-gray-100"
    >
      <div className="relative flex items-center justify-center">
        <img src={user.profile_picture} alt="" className={`size-12`} />
        <div className="absolute right-0 bottom-0 rounded-full border border-gray-300 bg-gray-100 p-[1px]">
          {showDropdown ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </div>

        {/* dropdown options */}
        {showDropdown && <DropdownBody />}
      </div>
    </div>
  );
};

export default UserProfile;
