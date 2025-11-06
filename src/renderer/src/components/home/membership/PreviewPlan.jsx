// store
import useStore from "../../../store/global";
import {AddPlanButtons } from "./AddPlanFormComponents";
// react icons
import { LuPhilippinePeso } from "react-icons/lu";
import { TiStar } from "react-icons/ti";
// helpers
import { displayDuration } from "../../../utils/membership_plan_helper";

const PreviewHeader = () => {
  return (
    <div className="bg-a15fg-black border-a15fg-yellow rounded-t-md border-b-8 p-3 text-white">
      <h1 className="font-semibold">Plan Preview</h1>
      <p className="text-xs">How your plan will appear to members</p>
    </div>
  );
};

const PreviewPlan = () => {
  const membershipPlan = useStore((state) => state.membershipPlan);
  const { plan, description } = displayDuration(membershipPlan.plan_duration);

  return (
    <div className="rounded-md ring-1 ring-neutral-300 shadow-sm bg-white">
      <PreviewHeader />
      <div className="flex flex-col gap-5 p-3">
        <h1 className="text-center text-4xl">
          {membershipPlan.plan_name.toUpperCase() || "DAILY"}
        </h1>
        <div className="flex items-center justify-center gap-1">
          <LuPhilippinePeso />
          <p className="text-a15fg-yellow-dark text-2xl font-semibold">
            {membershipPlan.plan_price
              ? membershipPlan.plan_price + ".00"
              : "0.00"}
          </p>
          <p className="text-sm">
            / {membershipPlan.plan_duration ? plan : "Daily"}
          </p>
        </div>
        <div>
          <p className="text-center text-sm text-gray-500">
            {membershipPlan.plan_duration ? description : "1 Day Membership"}
          </p>
        </div>
        <div className="flex flex-col gap-2 rounded-md bg-gray-100 p-2 text-gray-700">
          <h2 className="text-black">Plan Benefits</h2>

          {membershipPlan.plan_features.map((feat) => {
            return (
              <div key={feat.id} className="flex items-center gap-2 text-xs">
                <TiStar className="text-a15fg-yellow size-4" />
                <p>{feat.value}</p>
              </div>
            );
            
          })}
          {membershipPlan.plan_features.length === 0 && <p className="text-xs">No plan features added.</p>}
        </div>
        <div className="flex flex-col gap-2 rounded-md bg-gray-100 p-2">
          <h2>Description</h2>
          <p className="text-justify text-xs text-gray-700">
            {membershipPlan.plan_description
              ? membershipPlan.plan_description
              : "Provide details about the plan, its features, and benefits."}
          </p>
        </div>
        <AddPlanButtons/>
      </div>
     
    </div>
  );
};

export default PreviewPlan;
