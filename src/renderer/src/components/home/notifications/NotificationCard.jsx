// store
import useStore from "../../../store/global";
// react icons
import { IoMdNotifications, IoMdNotificationsOutline } from "react-icons/io";
// helper
import timeAgo from "./helper/timeAgo";
// services
import { readNotifications } from "../../../services/notifications";

const NotificationCard = ({ notification }) => {
  const notifications = useStore((state) => state.notifications);
  const setNotifications = useStore((state) => state.setNotifications);
  const setReadNotification = useStore((state) => state.setReadNotification);

  const readNotification = async () => {
    // viewing of notification
    setReadNotification(notification);
    if (notification.isRead === false) {
      await readNotifications(notification._id);
    }
    // updating notifications list
    const newNotifications = notifications.map((n) => {
      if (n._id === notification._id) {
        return { ...n, isRead: true };
      }
      return n;
    });
    setNotifications(newNotifications);
  };

  return (
    <div
      onClick={readNotification}
      className={`transition-color flex cursor-pointer gap-5 rounded-sm border bg-gray-50 p-5 duration-300 ease-in-out ${notification.isRead ? "border-gray-400 bg-gray-50 hover:bg-gray-100" : "border-yellow-400 bg-yellow-50 hover:bg-yellow-100"}`}
    >
      <div className="flex w-15 items-center justify-center">
        {notification.isRead ? (
          <IoMdNotificationsOutline className="size-7" />
        ) : (
          <IoMdNotifications className="size-7 text-yellow-500" />
        )}
      </div>
      <div className="w-full">
        <h1
          className={`font-medium ${notification.isRead ? "text-gray-500" : "text-yellow-700"}`}
        >
          {notification.title}
        </h1>
        <p className="line-clamp-1 text-xs text-gray-500">
          {notification.message}
        </p>
      </div>
      <div className="flex w-50 justify-end">
        <p className="text-xs text-gray-500">
          {timeAgo(notification.createdAt)}
        </p>
      </div>
    </div>
  );
};

export default NotificationCard;
