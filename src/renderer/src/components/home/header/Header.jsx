import useStore from "../../../store/global";
import UserProfile from "./UserProfile";
import { IoMdNotifications } from "react-icons/io";

const Header = () => {
  const notifications = useStore((state) => state.notifications);
  const unRead = notifications.filter((item) => item.isRead === false).length;

  return (
    <header className="fixed top-0 left-0 z-20 flex h-16 w-full justify-end gap-5 border-b border-neutral-300 bg-white p-2 pr-5 shadow-sm">
      <div className="flex items-center">
        {unRead > 0 && (
          <IoMdNotifications
            title={`You have ${unRead} notifications`}
            className="size-6 text-red-500"
          />
        )}
      </div>
      <UserProfile />
    </header>
  );
};

export default Header;
