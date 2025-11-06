// store
import useStore from "../store/global";
// react router
import { Outlet } from "react-router";
// components
import Notifications_Nav from "../components/home/notifications/Notifications_Nav";

const NotificationPage = () => {
  return (
    <section className="w-full">
      <div className="min-h-screen p-3">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3">
          <div className="inset-shadow-md flex w-full justify-between rounded-sm bg-white p-3 shadow-sm ring-1 ring-neutral-300">
            <Notifications_Nav />
          </div>
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default NotificationPage;
