// store
import useStore from "../../../store/global";
// components
import { RefreshBtn } from "../../ui/Buttons";
import NotificationCard from "./NotificationCard";
import NothingToDisplay from "../../ui/NothingToDisplay";

// react icons
import { IoMdNotifications } from "react-icons/io";

const NotificationListHeader = () => {
  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <IoMdNotifications className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">All Notifications</h2>
          <p className="text-xs text-gray-600">List of all notifications</p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <RefreshBtn className="hover:bg-gray-200" />
      </div>
    </div>
  );
};

const NotificationLast = () => {
  const notifications = useStore((state) => state.notifications);
  const len = notifications?.length;

  return (
    <div className="flex flex-col gap-3 p-3">
      <NotificationListHeader />
      <div className="flex flex-col gap-1">
        {len > 0 ? (
          notifications?.map((notification) => (
            <NotificationCard
              key={notification._id}
              notification={notification}
            />
          ))
        ) : (
          <NothingToDisplay
            text="No Notifications"
            subtext="You have no notifications"
          />
        )}
      </div>
    </div>
  );
};

const AllNotifications = () => {
  return (
    <section className="flex h-full min-h-150 w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <NotificationLast />
    </section>
  );
};

export default AllNotifications;
