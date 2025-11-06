// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
// plan features data
import feature_1 from "./data/plan_features_1.json";
import feature_2 from "./data/plan_features_2.json";
// utils
import planValidation from "../../../utils/plan_validation";
// API
import { addMembershipPlan } from "../../../api/membership_plan";

const PlanBasicInfo = () => {
  const membershipPlan = useStore((state) => state.membershipPlan);
  const setMembershipPlan = useStore((state) => state.setMembershipPlan);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <label htmlFor="plan_name" className="text-sm font-medium">
          Plan Name <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="text"
          id="plan_name"
          name="plan_name"
          value={membershipPlan.plan_name}
          onChange={(e) => setMembershipPlan(e)}
          placeholder="Enter plan name e.g. DAILY"
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Choose a clear, descriptive name for your membership plan
        </p>
      </div>
      <div className="flex gap-3">
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="plan_price" className="text-sm font-medium">
            Price <span className="text-sm text-gray-500">(PHP)</span>{" "}
            <span className="font-extrabold text-red-500">*</span>
          </label>
          <input
            type="number"
            id="plan_price"
            name="plan_price"
            value={membershipPlan.plan_price}
            onChange={(e) => setMembershipPlan(e)}
            placeholder="Enter plan price e.g. 50"
            className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          />
          <p className="text-xs font-medium text-gray-700">
            Monthly price in PHP
          </p>
        </div>
        <PlanDuration />
      </div>
    </div>
  );
};

const PlanDuration = () => {
  const membershipPlan = useStore((state) => state.membershipPlan);
  const setMembershipPlan = useStore((state) => state.setMembershipPlan);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="plan_duration" className="text-sm font-medium">
        Duration <span className="font-extrabold text-red-500">*</span>
      </label>
      <select
        name="plan_duration"
        id="plan_duration"
        value={membershipPlan.plan_duration}
        onChange={(e) => setMembershipPlan(e)}
        className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
      >
        <option value="">Select Duration</option>
        <option value="1_day">1 day</option>
        <option value="15_days">15 Days</option>
        <option value="1_month">1 Month</option>
        <option value="3_months">3 Months</option>
        <option value="6_months">6 Months</option>
        <option value="1_year">1 Year</option>
      </select>
      <p className="text-xs font-medium text-gray-700">
        Commitment period for this plan
      </p>
    </div>
  );
};

const PlanFeatures = () => {
  const serPlanFeatures = useStore((state) => state.setPlanFeatures);
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-sm font-medium">
        Plan Features <span className="font-extrabold text-red-500">*</span>
      </h1>
      <div className="flex gap-5 rounded-sm bg-gray-50 p-10 ring-1 ring-gray-500">
        {/* plan features 1 */}
        <div className="flex w-full flex-col gap-2 text-xs">
          {feature_1.map((feature) => {
            return (
              <div key={feature.id} className="flex items-center gap-2">
                <div className="flex w-5 items-center">
                  <input
                    id={feature.id}
                    type="checkbox"
                    value={feature.value}
                    onChange={(e) => serPlanFeatures(e)}
                    className="accent-a15fg-yellow size-4 cursor-pointer"
                  />
                </div>

                <label htmlFor={feature.id} className="cursor-pointer">
                  {feature.name}
                </label>
              </div>
            );
          })}
        </div>

        {/*plan features 2 */}
        <div className="flex w-full flex-col gap-2 text-xs">
          {feature_2.map((feature) => {
            return (
              <div key={feature.id} className="flex items-center gap-2">
                <div className="flex w-5 items-center">
                  <input
                    id={feature.id}
                    type="checkbox"
                    value={feature.value}
                    onChange={(e) => serPlanFeatures(e)}
                    className="accent-a15fg-yellow size-4 cursor-pointer"
                  />
                </div>
                <label htmlFor={feature.id} className="cursor-pointer">
                  {feature.name}
                </label>
              </div>
            );
          })}
        </div>
      </div>
      <p className="text-xs font-medium text-gray-700">
        Select all features included in this membership plan
      </p>
    </div>
  );
};

const PlanDescription = () => {
  const membershipPlan = useStore((state) => state.membershipPlan);
  const setMembershipPlan = useStore((state) => state.setMembershipPlan);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="plan-description">Plan Description</label>
      <textarea
        name="plan_description"
        id="plan-description"
        value={membershipPlan.plan_description}
        onChange={(e) => setMembershipPlan(e)}
        placeholder="Enter plan description"
        className="placeholder:text-a15fg-black focus:bg-white-50 h-20 w-full rounded-sm bg-gray-50 p-3 text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
      ></textarea>
      <p className="text-xs font-medium text-gray-700">
        Provide additional details about this plan for members
      </p>
    </div>
  );
};

const AddPlanButtons = () => {
  const [loading, setLoading] = useState(false);

  // state and actions from store
  const user = useStore((state) => state.user);
  const membershipPlan = useStore((state) => state.membershipPlan);
  const clearMembershipPlan = useStore((state) => state.clearMembershipPlan);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setMembershipsFetchTrigger = useStore(
    (state) => state.setMembershipsFetchTrigger,
  );

  async function addMembershipPlanHandler() {
    try {
      setLoading(true);
      const res = await addMembershipPlan(membershipPlan, user.role);
      if (!res.success) {
        throw new Error(res.message);
      }

      clearMembershipPlan();
      setMembershipsFetchTrigger();
      setModal(res);
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  }

  const addMembershipPlanPrompt = () => {
    const message = planValidation(membershipPlan);
    if (!message.success) {
      return setModal(message);
    }

    setModal({
      header: "Add Membership Plan?",
      message: "Are you sure you want to add this membership plan?",
      success: true,
    });
    setModalAction(() => addMembershipPlanHandler());
  };

  return (
    <div>
      <div className="flex gap-2">
        <ActionBtn
          text="Clear"
          onClick={() => clearMembershipPlan()}
          className="bg-red-500 text-white hover:bg-red-600"
        />
        <ActionBtn
          text={loading ? "" : "Add"}
          disabled={loading}
          onClick={() => addMembershipPlanPrompt()}
          className="bg-a15fg-black text-white hover:bg-black"
        >
          {loading && <Spinner className="fill-a15fg-yellow size-6" />}
        </ActionBtn>
      </div>
    </div>
  );
};

export { PlanBasicInfo, PlanFeatures, PlanDescription, AddPlanButtons };
