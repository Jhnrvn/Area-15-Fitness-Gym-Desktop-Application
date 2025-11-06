import useStore from "../../../store/global";
import { MdAdminPanelSettings } from "react-icons/md";

const ProfileImage = () => {
  const user = useStore((state) => state.user);

  return (
    <div className="flex h-20 items-center gap-4 border-b-1 border-gray-300 px-4">
      <div className="flex h-full w-15 items-center justify-center">
        <img src={user.profile_picture} alt="" className="size-15" />
      </div>
      <div className="flex flex-col">
        <p className="text-sm font-medium">
          {user?.name.firstName} {user?.name.lastName}
        </p>
        <div className="flex items-center gap-1 text-xs text-blue-600">
          <MdAdminPanelSettings />
          <p>{user?.role}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileImage;
