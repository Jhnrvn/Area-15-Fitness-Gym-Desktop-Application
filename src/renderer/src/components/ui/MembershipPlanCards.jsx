// react hooks
import { useState } from "react";
// store
import useStore from "../../store/global";
// components
import Spinner from "./Spinner";
// react icons
import { TiStar } from "react-icons/ti";
import { FiEdit } from "react-icons/fi";
import { MdArchive } from "react-icons/md";
import { MdAutorenew } from "react-icons/md";
// helpers
import { displayDuration } from "../../utils/membership_plan_helper";
import {
  renewMembershipValidation,
  changeMembershipValidation,
} from "../home/members/validations/validation";
// services
import { renewMembershipPlan } from "../../api/members";
import { changeMembershipPlan } from "../../services/members";
import { archiveMembershipPlan } from "../../services/membership-plans";

// membership plan card action buttons
const ActionButtons = ({ loading, setLoading, plan }) => {
  // state and action from store
  const user = useStore((state) => state.user);
  const setShowEditPlanForm = useStore((state) => state.setShowEditPlanForm);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const hideModal = useStore((state) => state.hideModal);
  const setMembershipsFetchTrigger = useStore(
    (state) => state.setMembershipsFetchTrigger,
  );

  const archiveMembershipPlanHandler = async () => {
    try {
      hideModal();
      setLoading(true);
      const res = await archiveMembershipPlan(plan._id, user.role);

      if (!res.success) throw new Error(res.message);

      setModal(res);
      setMembershipsFetchTrigger();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const archiveMembership = () => {
    setModal({
      header: "Are you sure?",
      message: "You want to archive this plan?",
      success: false,
    });
    setModalAction(() => archiveMembershipPlanHandler());
  };

  if (user.role !== "Admin") return null;

  return (
    <div className="flex w-full items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => setShowEditPlanForm(true, plan)}
        className="flex h-10 w-full cursor-pointer items-center justify-center rounded-sm bg-gray-200 transition-colors duration-300 ease-in hover:bg-gray-300"
      >
        Edit
      </button>
      <button
        title="Archive"
        type="button"
        disabled={loading}
        onClick={archiveMembership}
        className="flex h-10 w-15 cursor-pointer items-center justify-center rounded-sm bg-red-500 transition-colors duration-300 ease-in hover:bg-red-600"
      >
        {loading ? (
          <Spinner className="size-5 fill-white" />
        ) : (
          <MdArchive className="size-5 text-white" />
        )}
      </button>
    </div>
  );
};

const MembershipPlanCard = ({ plan }) => {
  // loading state
  const [loading, setLoading] = useState(false);

  const planDuration = displayDuration(plan.plan_duration);

  return (
    <div className="hover:border-a15fg-yellow rounded-md border border-gray-300 transition-colors duration-300 ease-in">
      <div className="flex flex-col gap-5 p-5">
        <div className="flex flex-col gap-2">
          {/* plan name */}
          <h1 className="text-4xl">{plan.plan_name}</h1>

          {/* plan duration */}
          <div>
            <p className="text-sm text-gray-500">{planDuration.description}</p>
          </div>

          {/* plan price */}
          <div className="flex items-center gap-1">
            <p className="text-a15fg-yellow-dark text-3xl font-medium">
              ₱{" "}
              {plan.plan_price.toLocaleString("en-PH", {
                minimumFractionDigits: 2,
              })}
            </p>
            <p className="text-sm">/ {planDuration.plan}</p>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="flex flex-col gap-2 rounded-md bg-gray-50 p-2">
          <h2 className="text-sm font-medium">Description</h2>
          <p className="line-clamp-4 h-20 overflow-hidden text-justify text-xs text-gray-700">
            {plan.plan_description}
          </p>
        </div>

        {/* BENEFITS */}
        <div className="flex flex-col gap-1 rounded-md bg-gray-50 p-2 text-gray-700">
          <h2 className="text-sm font-medium">Plan Benefits</h2>
          <div className="h-20 overflow-hidden">
            {plan.plan_features.slice(0, 4).map((feat) => (
              <div key={feat.id} className="flex items-center gap-1 text-xs">
                <div className="w-min-7 flex items-center justify-center">
                  <TiStar className="text-a15fg-yellow size-4" />
                </div>
                <p className="truncate" title={feat.value}>
                  {feat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ActionButtons loading={loading} setLoading={setLoading} plan={plan} />
      </div>
    </div>
  );
};

const RenewPlanDropdown = ({ isEditing, setIsEditing }) => {
  const memberships = useStore((state) => state.memberships);
  const membershipInfo = useStore((state) => state.membershipInfo);
  const setMembershipInfo = useStore((state) => state.setMembershipInfo);
  const setModal = useStore((state) => state.setModal);
  const setPaymentConfirmationModal = useStore(
    (state) => state.setPaymentConfirmationModal,
  );
  const resetPaymentConfirmationModal = useStore(
    (state) => state.resetPaymentConfirmationModal,
  );
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );
  const clearShowMemberInfo = useStore((state) => state.clearShowMemberInfo);

  async function renewMembership() {
    const message = await renewMembershipPlan(membershipInfo);
    if (!message.success) {
      return setModal(message);
    }

    setModal(message);
    setFetchMembersTrigger();
    resetPaymentConfirmationModal();
    clearShowMemberInfo();
  }

  function renewHandler() {
    const res = renewMembershipValidation(membershipInfo, memberships);
    if (!res.success) {
      return setModal(res);
    }
    setPaymentConfirmationModal({
      ...membershipInfo,
      action: renewMembership,
    });
  }

  return (
    <div className="my-3 flex w-full flex-col gap-1">
      <div className="flex gap-3">
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="plan" className="text-sm font-medium text-blue-800">
            Membership Plan
          </label>
          <select
            name="plan"
            id="plan"
            value={membershipInfo?.plan}
            onChange={(e) => setMembershipInfo(e)}
            className="h-10 rounded-sm border border-blue-600 p-2 text-sm"
          >
            <option value="">Select a plan</option>
            {memberships.map((plan) => {
              return (
                <option key={plan._id} value={plan._id}>
                  {plan.plan_name}
                </option>
              );
            })}
          </select>
        </div>
        <div className="flex w-full flex-col gap-1">
          <label
            htmlFor="discount_rate"
            className="text-sm font-medium text-blue-800"
          >
            Discount Status
          </label>
          <select
            name="discount_rate"
            id="discount_rate"
            value={membershipInfo?.discount_rate}
            onChange={(e) => setMembershipInfo(e)}
            className="h-10 rounded-sm border border-blue-600 p-2 text-sm"
          >
            <option value="">Select</option>
            <option value={"0"}>Not Discounted</option>
            <option value={"0.2"}>Discounted</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex w-full items-center gap-2">
        <button
          type="button"
          onClick={() => setIsEditing(!isEditing)}
          className="h-10 w-full cursor-pointer rounded-sm border bg-blue-50 py-2 text-sm text-blue-600 transition-colors duration-300 ease-in hover:bg-blue-100"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={renewHandler}
          className="h-10 w-full cursor-pointer rounded-sm bg-blue-600 py-2 text-sm text-white transition-colors duration-300 ease-in hover:bg-blue-700"
        >
          Confirm
        </button>
      </div>
    </div>
  );
};

{
  /* [ ] todo: state for allowing or disallowing editing */
}
const RenewMembershipPlan = () => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex w-full flex-col gap-2 rounded-md border border-blue-500 bg-blue-50 p-3 px-10">
      <div className="flex items-center gap-2">
        <MdAutorenew className="size-6 text-blue-800" />
        <h1 className="font-medium text-blue-800">Renew Membership</h1>
      </div>
      <p className="text-xs text-blue-700">
        This membership has expired. Choose a plan to renew access.
      </p>
      {isEditing && (
        <RenewPlanDropdown isEditing={isEditing} setIsEditing={setIsEditing} />
      )}

      {!isEditing && (
        <button
          type="button"
          onClick={() => setIsEditing(!isEditing)}
          className="h-10 cursor-pointer rounded-sm bg-blue-600 py-2 text-sm text-white transition-colors duration-300 ease-in hover:bg-blue-700"
        >
          Choose Renewal Plan
        </button>
      )}
    </div>
  );
};

const EditMembershipDropdown = ({ isEditing, setIsEditing }) => {
  // loading state
  const [loading, setLoading] = useState(false);

  // state and action from store
  const user = useStore((state) => state.user);
  const memberships = useStore((state) => state.memberships);
  const membershipInfo = useStore((state) => state.membershipInfo);
  const setMembershipInfo = useStore((state) => state.setMembershipInfo);
  const setModal = useStore((state) => state.setModal);
  const setPaymentConfirmationModal = useStore(
    (state) => state.setPaymentConfirmationModal,
  );
  const resetPaymentConfirmationModal = useStore(
    (state) => state.resetPaymentConfirmationModal,
  );
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );
  const clearShowMemberInfo = useStore((state) => state.clearShowMemberInfo);

  const changeMembershipHandler = async () => {
    try {
      setLoading(true);
      const message = await changeMembershipPlan(membershipInfo);
      if (!message.success) {
        throw new Error(message.message);
      }
      setModal(message);
      setFetchMembersTrigger();
      resetPaymentConfirmationModal();
      clearShowMemberInfo();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  // show modal to
  const changeMembership = () => {
    if (user.role !== "Admin") {
      return setModal({
        header: "Error!",
        message:
          "You are not authorized to change membership. Contact the admin.",
        success: false,
      });
    }

    const res = changeMembershipValidation(membershipInfo, memberships);
    if (!res.success) {
      return setModal(res);
    }
    setPaymentConfirmationModal({
      ...membershipInfo,
      action: changeMembershipHandler,
    });
  };
  return (
    <div className="my-3 flex w-full flex-col gap-1">
      <div className="flex gap-3">
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="plan" className="text-sm font-medium text-yellow-800">
            Membership Plan
          </label>
          <select
            name="plan"
            id="plan"
            value={membershipInfo?.plan}
            onChange={(e) => setMembershipInfo(e)}
            className="h-10 rounded-sm border border-yellow-600 p-2 text-sm"
          >
            <option value="">Select a plan</option>
            {memberships.map((plan) => {
              return (
                <option key={plan._id} value={plan._id}>
                  {plan.plan_name}
                </option>
              );
            })}
          </select>
        </div>
        <div className="flex w-full flex-col gap-1">
          <label
            htmlFor="discount_rate"
            className="text-sm font-medium text-yellow-800"
          >
            Discount Status
          </label>
          <select
            name="discount_rate"
            id="discount_rate"
            value={membershipInfo?.discount_rate}
            onChange={(e) => setMembershipInfo(e)}
            className="h-10 rounded-sm border border-yellow-600 p-2 text-sm"
          >
            <option value="">Select</option>
            <option value={"0"}>Not Discounted</option>
            <option value={"0.2"}>Discounted</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex w-full items-center gap-2">
        <button
          type="button"
          disabled={loading}
          onClick={() => setIsEditing(!isEditing)}
          className="h-10 w-full cursor-pointer rounded-sm border bg-yellow-50 py-2 text-sm text-yellow-600 transition-colors duration-300 ease-in hover:bg-yellow-100"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={changeMembership}
          className="flex h-10 w-full cursor-pointer items-center justify-center rounded-sm bg-yellow-400 py-2 text-sm text-white transition-colors duration-300 ease-in hover:bg-yellow-500"
        >
          {loading ? <Spinner className="size-7 fill-white" /> : <p>Confirm</p>}
        </button>
      </div>
    </div>
  );
};

const EditMembershipPlan = () => {
  // editing state
  const [isEditing, setIsEditing] = useState(false);

  // state from store
  const user = useStore((state) => state.user);

  if (user.role !== "Admin") {
    return (
      <div className="rounded-md border border-yellow-400 bg-yellow-50 p-3 text-xs text-yellow-700">
        Only <strong>administrators</strong> are authorized to edit or modify a
        member's membership plan. Please contact an admin if changes are needed.
      </div>
    );
  }

  return (
    <div className="border-a15fg-yellow flex w-full flex-col gap-2 rounded-md border bg-yellow-50 p-3 px-10">
      <div className="flex items-center gap-2">
        <FiEdit className="size-5 text-yellow-600" />
        <h1 className="text-yellow-700">Edit Membership Plan</h1>
      </div>
      <p className="text-xs">
        Update the membership plan if there was an error during assignment.
      </p>

      {/* show edit membership form */}
      {isEditing && (
        <EditMembershipDropdown
          isEditing={isEditing}
          setIsEditing={setIsEditing}
        />
      )}

      {!isEditing && (
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="hover:bg-a15fg-yellow cursor-pointer rounded-sm bg-yellow-300 py-1 transition-colors duration-300 ease-in"
        >
          Edit Plan
        </button>
      )}
    </div>
  );
};

export { MembershipPlanCard, RenewMembershipPlan, EditMembershipPlan };
