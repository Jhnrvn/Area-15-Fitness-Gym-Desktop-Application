// react router
import { Outlet } from "react-router";
// store
import useStore from "../store/global";
// components
import Members_Nav from "../components/home/members/Members_Nav";
import CountCard from "../components/ui/CountCard";
// react icons
import { IoIosTime } from "react-icons/io";
import { FaUserGroup, FaUserCheck, FaUserXmark } from "react-icons/fa6";

const MembersPage = () => {
  const membersList = useStore((state) => state.membersList);

  return (
    <section className="scrollbar-hide w-full">
      <div className="min-h-screen p-3">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3">
          <div className="inset-shadow-md flex w-full justify-between rounded-sm bg-white p-3 shadow-sm ring-1 ring-neutral-300">
            <Members_Nav />
            <div className="flex w-full max-w-200 gap-3">
              <CountCard
                text="Members"
                textColor="text-blue-700"
                count={membersList?.total}
                icon="bg-blue-500"
                className="bg-blue-50 border-blue-400"
              >
                <FaUserGroup className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Done Session"
                textColor="text-emerald-700"
                count={membersList?.doneSession}
                icon="bg-emerald-500"
                className="bg-emerald-50 border-emerald-400"
              >
                <FaUserCheck className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Working Out"
                textColor="text-yellow-700"
                count={membersList?.workingOut}
                icon="bg-yellow-500"
                className="bg-yellow-50 border-yellow-400"
              >
                <IoIosTime className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Not Visited"
                textColor="text-red-700"
                count={membersList?.notVisited}
                icon="bg-red-500"
                className="bg-red-50 border-red-400"
              >
                <FaUserXmark className="size-6 text-white" />
              </CountCard>
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default MembersPage;
