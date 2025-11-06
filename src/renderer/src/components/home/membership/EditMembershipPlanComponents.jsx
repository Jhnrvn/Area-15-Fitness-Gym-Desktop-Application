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
// validations
import { editFormValidation } from "./validations/validations";
// services
import { updateMembershipPlan } from "../../../services/membership-plans";

const EditPlanHeader = () => {
  return (
    <div className="w-full rounded-xs border border-amber-200 bg-amber-100 p-3">
      <h2 className="font-semibold text-amber-700">Edit Membership Plan</h2>
      <p className="text-xs text-amber-700">
        Update the plan name, price, duration, and included benefits.
      </p>
    </div>
  );
};

const PlanBasicInfo = () => {
  // state and action from store
  const editPlanForm = useStore((state) => state.editPlanForm);
  const setEditPlanForm = useStore((state) => state.setEditPlanForm);

  return (
    <div className="flex w-full gap-5">
      {/* Plan Name */}
      <div className="flex w-1/3 flex-col gap-1">
        <label htmlFor="plan_name" className="text-sm font-medium">
          Plan Name <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="text"
          id="plan_name"
          name="plan_name"
          value={editPlanForm.plan_name}
          onChange={(e) => setEditPlanForm(e)}
          placeholder="Enter plan name e.g. DAILY"
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Update the name of this plan
        </p>
      </div>

      {/* Plan Price */}
      <div className="flex w-1/3 flex-col gap-1">
        <label htmlFor="plan_price" className="text-sm font-medium">
          Price <span className="text-sm text-gray-500">(PHP)</span>{" "}
          <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="number"
          id="plan_price"
          name="plan_price"
          value={editPlanForm.plan_price}
          onChange={(e) => setEditPlanForm(e)}
          placeholder="Enter plan price e.g. 50"
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Update the price of this plan
        </p>
      </div>

      {/* Plan Duration */}
      <div className="flex w-1/3 flex-col gap-1">
        <label htmlFor="plan_duration" className="text-sm font-medium">
          Duration <span className="font-extrabold text-red-500">*</span>
        </label>
        <select
          name="plan_duration"
          id="plan_duration"
          value={editPlanForm.plan_duration}
          onChange={(e) => setEditPlanForm(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        >
          <option value="">Select Duration</option>
          <option value="1_day">1 Day</option>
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
    </div>
  );
};

const PlanFeatures = () => {
  const setEditPlanFeatures = useStore((state) => state.setEditPlanFeatures);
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
                    onChange={(e) => setEditPlanFeatures(e)}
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
                    onChange={(e) => setEditPlanFeatures(e)}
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
  // state and action from store
  const editPlanForm = useStore((state) => state.editPlanForm);
  const setEditPlanForm = useStore((state) => state.setEditPlanForm);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="plan-description">Plan Description</label>
      <textarea
        name="plan_description"
        id="plan-description"
        value={editPlanForm.plan_description}
        onChange={(e) => setEditPlanForm(e)}
        placeholder="Enter plan description"
        className="placeholder:text-a15fg-black focus:bg-white-50 h-20 w-full rounded-sm bg-gray-50 p-3 text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
      ></textarea>
      <p className="text-xs font-medium text-gray-700">
        Provide additional details about this plan for members
      </p>
    </div>
  );
};

const ActionBtns = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // state from store
  const user = useStore((state) => state.user);
  const editPlanForm = useStore((state) => state.editPlanForm);
  const clearEditPlanForm = useStore((state) => state.clearEditPlanForm);
  const setModal = useStore((state) => state.setModal);
  const hideModal = useStore((state) => state.hideModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setMembershipsFetchTrigger = useStore(
    (state) => state.setMembershipsFetchTrigger,
  );

  const updatePlanHandler = async () => {
    try {
      hideModal();
      setLoading(true);

      const res = await updateMembershipPlan(editPlanForm, user.role);
      if (!res.success) {
        throw new Error(res.message);
      }
      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });
      clearEditPlanForm();
      setMembershipsFetchTrigger();
    } catch (error) {
      return {
        header: "Error!",
        message: error.message,
        success: false,
      };
    } finally {
      setLoading(false);
    }
  };

  const editFormValidationHandler = () => {
    const message = editFormValidation(editPlanForm);
    if (!message.success) {
      return setModal({
        header: "Error!",
        message: message.message,
        success: false,
      });
    }

    setModal({
      header: "Save Plan?",
      message: "Are you sure you want to save this plan?",
      success: true,
    });

    setModalAction(() => updatePlanHandler());
  };

  return (
    <div className="flex w-full justify-end">
      <div className="flex w-1/3 gap-1">
        <ActionBtn
          text="Close"
          onClick={clearEditPlanForm}
          className="bg-red-500 text-sm text-white"
        />
        <ActionBtn
          text={loading ? "" : "Save"}
          disabled={loading}
          onClick={editFormValidationHandler}
          className="bg-a15fg-black text-sm text-white"
        >
          {loading && <Spinner className="fill-a15fg-yellow size-6" />}
        </ActionBtn>
      </div>
    </div>
  );
};

export {
  EditPlanHeader,
  PlanBasicInfo,
  PlanFeatures,
  PlanDescription,
  ActionBtns,
};
