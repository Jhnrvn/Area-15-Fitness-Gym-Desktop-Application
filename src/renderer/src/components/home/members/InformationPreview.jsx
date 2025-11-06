// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
// react icons
import { FaLightbulb } from "react-icons/fa6";
// helpers
import {
  showPlanName,
  showTotalPrice,
} from "../../../utils/addingNewMember.utils";
import AddNewMemberValidation from "../../../utils/add_new_member_validation";
// api
import { addNewMember } from "../../../api/members";

const ActionButtons = () => {
  const [loading, setLoading] = useState(false);
  const newMember = useStore((state) => state.newMember);
  const clearNewMember = useStore((state) => state.clearNewMember);
  const setPaymentConfirmationModal = useStore(
    (state) => state.setPaymentConfirmationModal,
  );
  const resetPaymentConfirmationModal = useStore(
    (state) => state.resetPaymentConfirmationModal,
  );
  const setModal = useStore((state) => state.setModal);
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );

  async function confirmAddingMemberHandler() {
    try {
      setLoading(true);
      const response = await addNewMember(newMember);

      console.log(response);
      if (!response.success) {
        throw new Error(response.message);
      }

      setFetchMembersTrigger();
      clearNewMember();
      resetPaymentConfirmationModal();
      setModal(response);
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  }

  function addNewMemberVerifier() {
    const message = AddNewMemberValidation(newMember);
    if (!message.success) {
      setModal(message);
      return;
    }
    setPaymentConfirmationModal({
      ...newMember,
      action: confirmAddingMemberHandler,
    });
  }

  return (
    <div className="flex items-center justify-end gap-2 p-3">
      <ActionBtn
        text="Clear"
        onClick={() => clearNewMember()}
        className="bg-red-500 text-white hover:bg-red-600"
      />
      <ActionBtn
        text={loading ? "" : "Proceed"}
        disabled={loading}
        onClick={() => addNewMemberVerifier()}
        className="bg-a15fg-black text-white hover:bg-black"
      >
        {loading && <Spinner className="fill-a15fg-yellow size-6" />}
      </ActionBtn>
    </div>
  );
};

const InformationPreviewHeader = () => {
  return (
    <div className="bg-a15fg-black-2 border-a15fg-yellow rounded-t-md border-b-8 p-3 text-white">
      <h1 className="font-semibold">Preview</h1>
      <p className="text-xs">Confirm the member's details below.</p>
    </div>
  );
};

const DisplayMemberInfo = () => {
  const newMember = useStore((state) => state.newMember);

  return (
    <div className="flex flex-col gap-2 p-3">
      <div className="flex w-full flex-col gap-1">
        <h2 className="text-xs font-medium">Full Name</h2>
        <input
          type="text"
          value={
            newMember.firstName
              ? newMember.firstName + " " + newMember.lastName
              : "N/A"
          }
          readOnly
          disabled
          className="h-10 w-full rounded-sm border-1 border-gray-300 bg-gray-100 p-2 text-center text-sm text-gray-600"
        />
      </div>

      <div className="flex gap-2">
        <div className="flex w-full flex-col gap-1">
          <h2 className="text-xs font-medium">Age</h2>
          <input
            type="text"
            value={newMember.age || "N/A"}
            readOnly
            disabled
            className="h-10 w-full rounded-sm border-1 border-gray-300 bg-gray-100 p-2 text-center text-sm text-gray-600"
          />
        </div>

        <div className="flex w-full flex-col gap-1">
          <h2 className="text-xs font-medium">Gender</h2>
          <input
            type="text"
            value={newMember.gender || "N/A"}
            readOnly
            disabled
            className="h-10 w-full rounded-sm border-1 border-gray-300 bg-gray-100 p-2 text-center text-sm text-gray-600"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <div className="flex w-full flex-col gap-1">
          <h2 className="text-xs font-medium">Email</h2>
          <input
            type="text"
            value={newMember.email || "Optional"}
            readOnly
            disabled
            className="h-10 w-full rounded-sm border-1 border-gray-300 bg-gray-100 p-2 text-center text-sm text-gray-600"
          />
        </div>
        <div className="flex w-full flex-col gap-1">
          <h2 className="text-xs font-medium">Member Type</h2>
          <input
            type="text"
            value={newMember.member_type || "N/A"}
            readOnly
            disabled
            className="h-10 w-full rounded-sm border-1 border-gray-300 bg-gray-100 p-2 text-center text-sm text-gray-600"
          />
        </div>
      </div>
    </div>
  );
};

const PreviewPlanRemainder = () => {
  return (
    <div className="bg-gray-200 p-3 text-gray-800">
      <p className="text-xs">Review the selected membership plan details</p>
    </div>
  );
};

const PlanDetails = () => {
  const newMember = useStore((state) => state.newMember);
  const memberships = useStore((state) => state.memberships);
  const id = newMember.plan;

  /**
   * @description utility functions that return the membership plan name of the selected  membership plan and the membership plan total price after discount
   */
  const planName = showPlanName(id, memberships);
  const planPrice = showTotalPrice(newMember, memberships);

  return (
    <div className="flex flex-col gap-2 p-3 pb-0">
      <div className="flex gap-2">
        <div className="flex w-full flex-col gap-1">
          <h2 className="text-xs font-medium">Plan</h2>
          <input
            type="text"
            value={newMember.plan ? planName : "N/A"}
            readOnly
            disabled
            className="h-10 w-full rounded-sm border-1 border-gray-300 bg-gray-100 p-2 text-center text-sm text-gray-600"
          />
        </div>

        <div className="flex w-full flex-col gap-1">
          <h2 className="text-xs font-medium">Discounted</h2>
          <input
            type="text"
            value={newMember.discount_rate === "0.2" ? "Yes" : "No"}
            readOnly
            disabled
            className="h-10 w-full rounded-sm border-1 border-gray-300 bg-gray-100 p-2 text-center text-sm text-gray-600"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <div className="flex w-full flex-col gap-1">
          <h2 className="text-xs font-medium">Total Amount to Pay</h2>
          <input
            type="text"
            value={"₱ " + (planPrice || "0") + ".00"}
            readOnly
            disabled
            className="h-10 w-full rounded-sm border-1 border-gray-300 bg-gray-100 p-2 text-center text-sm text-gray-600"
          />
        </div>
      </div>
    </div>
  );
};

const InformationPreview = () => {
  return (
    <div className="max-w-100 min-w-100 rounded-md bg-white shadow-sm ring-1 ring-neutral-300">
      <InformationPreviewHeader />
      <DisplayMemberInfo />
      <PreviewPlanRemainder />
      <PlanDetails />
      <ActionButtons />
    </div>
  );
};

const QuickTips = () => {
  return (
    <div className="bg-a15fg-black flex max-w-100 min-w-100 flex-col gap-2 rounded-md p-5 text-white">
      <div className="flex items-center gap-2">
        <p>Quick Tips </p>
        <FaLightbulb className="text-a15fg-yellow" />
      </div>
      <p className="text-justify text-xs">
        Double-check the member's details before adding. This helps prevent
        errors and ensures accurate records.
      </p>
    </div>
  );
};

export { InformationPreview, QuickTips };
