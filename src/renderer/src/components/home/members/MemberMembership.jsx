// store
import useStore from "../../../store/global";
// components
import {
  RenewMembershipPlan,
  EditMembershipPlan,
} from "../../ui/MembershipPlanCards";
// helpers
import { getRemainingDays } from "./helpers/members.helper";
import { formatDate } from "../../../utils/date_helpers";

const MembershipStatus = () => {
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const plan = showMemberInfo?.currentPlan?.plan;
  const status = getRemainingDays(showMemberInfo?.currentPlan?.endDate);

  return (
    <div>
      <div className="w-full">
        <h1 className="text-sm font-medium">Membership Status:</h1>
      </div>
      <div className="flex w-full flex-col rounded-md border border-gray-300 p-3 px-10">
        <ul className="flex flex-col gap-1">
          <li className="flex justify-between text-xs text-gray-700">
            <p>Membership: </p>
            <p>{plan?.plan_name || "N/A"}</p>
          </li>
          <li className="flex justify-between text-xs text-gray-700">
            <p>Remaining Days:</p>
            <p>{status || "N/A"}</p>
          </li>
          <li className="flex justify-between text-xs text-gray-700">
            <p>Status</p>
            <p className={status ? "text-green-600" : "text-red-600"}>
              {status ? "Active" : "Expired"}
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
};

const CurrentPlanInfo = () => {
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const currentPlan = showMemberInfo.currentPlan;

  const discount = currentPlan?.plan?.plan_price * currentPlan?.discount_rate;

  return (
    <div>
      <div className="w-full">
        <h1 className="text-sm font-medium">Current Plan Details:</h1>
      </div>
      <div className="flex w-full flex-col rounded-md border border-gray-300 p-3 px-10">
        <ul className="flex flex-col gap-1">
          <li className="flex justify-between text-xs text-gray-700">
            <p>Name: </p>
            <p>{currentPlan?.plan?.plan_name || "N/A"}</p>
          </li>
          <li className="flex justify-between text-xs text-gray-700">
            <p>Price:</p>
            <p>-{discount || "0.00"}</p>
          </li>
          <li className="flex justify-between text-xs text-gray-700">
            <p>Total Price(-{currentPlan?.discount_rate * 100 || 0}%):</p>
            <p>₱ {currentPlan?.price || "0.00"}</p>
          </li>
          <li className="flex justify-between text-xs text-gray-700">
            <p>Start Date:</p>
            <p>{formatDate(currentPlan?.startDate)}</p>
          </li>
          <li className="flex justify-between text-xs text-gray-700">
            <p>End Date:</p>
            <p>{formatDate(currentPlan?.endDate)}</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

const MemberMembership = () => {
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const status = getRemainingDays(showMemberInfo?.currentPlan?.endDate);

  return (
    <section className="flex flex-col gap-3 overflow-y-scroll">
      <MembershipStatus />
      <CurrentPlanInfo />

      <div className="flex gap-3">
        {/* display edit and renew membership plan */}
        {status ? <EditMembershipPlan /> : <RenewMembershipPlan />}
      </div>
    </section>
  );
};

export default MemberMembership;
