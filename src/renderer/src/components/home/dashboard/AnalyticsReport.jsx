// store
import useStore from "../../../store/global";
// components
import MembershipTrendsChart from "./analytics_charts/MembershipTrendsChart";
import MemberCountChart from "./analytics_charts/MemberCountChart";
import GenderChart from "./analytics_charts/GenderChart";
import MemberTypeChart from "./analytics_charts/MemberTypeChart";
import BiometricChart from "./analytics_charts/BiometricChart";
import AttendanceChart from "./analytics_charts/AttendanceChart";
import { RiDashboardFill } from "react-icons/ri";
import { RefreshBtn } from "../../ui/Buttons";

const DashboardHeader = () => {
  // action from store
  const setMembershipsFetchTrigger = useStore(
    (state) => state.setMembershipsFetchTrigger,
  );

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <RiDashboardFill className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">Dashboard</h2>
          <p className="text-xs text-gray-600">View gym analytics</p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <RefreshBtn
          onClick={setMembershipsFetchTrigger}
          className="hover:bg-gray-200"
        />
      </div>
    </div>
  );
};

const AnalyticsReport = () => {
  return (
    <div className="flex min-h-150 gap-3 flex-col border border-gray-300 bg-white p-3 shadow-sm">
      <DashboardHeader />
      <div className="grid grid-cols-5 gap-3">
        {/* LEFT SIDE */}
        <div className="col-span-2 flex flex-col gap-3">
          <MembershipTrendsChart />
        </div>
        <div className="col-span-3 grid grid-cols-2 gap-3 xl:grid-cols-5">
          <div className="flex flex-col gap-3 xl:col-span-3">
            <MemberTypeChart />
            <GenderChart />
          </div>
          <div className="xl:col-span-2">
            <BiometricChart />
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-3">
          <MemberCountChart />
        </div>
        <div className="col-span-3 flex flex-col gap-3">
          <AttendanceChart />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsReport;
