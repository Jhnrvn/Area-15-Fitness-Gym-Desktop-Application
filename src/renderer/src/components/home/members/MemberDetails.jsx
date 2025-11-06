// store
import useStore from "../../../store/global";
// react icons
import { FiEdit } from "react-icons/fi";
import { MdClose } from "react-icons/md";
// helpers
import { editMemberDetailsValidation } from "../../../utils/member_info_helpers";
// api
import { updateMemberDetails } from "../../../api/members";

const DetailsInfo = () => {
  return (
    <div className="rounded-md border border-yellow-400 bg-yellow-50 p-3 text-xs text-yellow-700">
      View and manage member information. Update details to keep records
      accurate
    </div>
  );
};

const MemberName = () => {
  // value, setter, and state for allowing or disallowing editing
  const detailsInfo = useStore((state) => state.detailsInfo);
  const setDetailsInfo = useStore((state) => state.setDetailsInfo);
  const editDetails = useStore((state) => state.editDetails);

  return (
    <div className="flex gap-3">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="firstName" className="text-sm font-medium">
          First Name
        </label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          placeholder="e.g. Juan"
          disabled={!editDetails}
          value={detailsInfo.firstName}
          onChange={(e) => setDetailsInfo(e)}
          className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editDetails ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
        />
        <p className="text-xs font-light text-gray-700">
          Please provide your first name
        </p>
      </div>
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="lastName" className="text-sm font-medium">
          Last Name
        </label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          placeholder="e.g. Dela Cruz"
          disabled={!editDetails}
          value={detailsInfo.lastName}
          onChange={(e) => setDetailsInfo(e)}
          className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editDetails ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
        />
        <p className="text-xs font-light text-gray-700">
          Please provide your first name
        </p>
      </div>
    </div>
  );
};

const AgeAndEmail = () => {
  // value, setter, and state for allowing or disallowing editing
  const detailsInfo = useStore((state) => state.detailsInfo);
  const setDetailsInfo = useStore((state) => state.setDetailsInfo);
  const editDetails = useStore((state) => state.editDetails);

  return (
    <div className="flex gap-3">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="age" className="text-sm font-medium">
          Age
        </label>
        <input
          type="number"
          id="age"
          name="age"
          placeholder="min 14 years old"
          min={14}
          disabled={!editDetails}
          value={detailsInfo.age}
          onChange={(e) => setDetailsInfo(e)}
          className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editDetails ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
        />
        <p className="text-xs font-light text-gray-700">
          Please provide your first name
        </p>
      </div>
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="No email provided"
          disabled={!editDetails}
          value={detailsInfo.email || ""}
          onChange={(e) => setDetailsInfo(e)}
          className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editDetails ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
        />
        <p className="text-xs font-light text-gray-700">
          Please provide your last name
        </p>
      </div>
    </div>
  );
};

const GenderDropdown = () => {
  // value, setter, and state for allowing or disallowing editing
  const detailsInfo = useStore((state) => state.detailsInfo);
  const setDetailsInfo = useStore((state) => state.setDetailsInfo);
  const editDetails = useStore((state) => state.editDetails);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="gender" className="text-sm font-medium">
        Gender
      </label>
      <select
        name="gender"
        id="gender"
        disabled={!editDetails}
        value={detailsInfo.gender}
        onChange={(e) => setDetailsInfo(e)}
        className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editDetails ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
      >
        <option value="">Select</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <p className="text-xs font-light text-gray-700">
        Choose the appropriate gender option
      </p>
    </div>
  );
};

const MemberTypeDropdown = () => {
  // value, setter, and state for allowing or disallowing editing
  const detailsInfo = useStore((state) => state.detailsInfo);
  const setDetailsInfo = useStore((state) => state.setDetailsInfo);
  const editDetails = useStore((state) => state.editDetails);

  return (
    <div className="flex w-full flex-col gap-1">
      <label htmlFor="member_type" className="text-sm font-medium">
        Member Type
      </label>
      <select
        name="member_type"
        id="member_type"
        disabled={!editDetails}
        value={detailsInfo?.member_type}
        onChange={(e) => setDetailsInfo(e)}
        className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editDetails ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
      >
        <option value="">Select</option>
        <option value="Member">Member</option>
        <option value="Trainer">Trainer</option>
      </select>
      <p className="text-xs font-light text-gray-700">
        Assign a member type to this user
      </p>
    </div>
  );
};

const EditButton = () => {
  // state storing the member details
  const detailsInfo = useStore((state) => state.detailsInfo);
  const user = useStore((state) => state.user);

  // state and setter for allowing or disallowing editing
  const editDetails = useStore((state) => state.editDetails);
  const setEditDetails = useStore((state) => state.setEditDetails);

  // state and setter for disabling and enabling the update member details button
  const updateMemberDetailsBtnStatus = useStore(
    (state) => state.updateMemberDetailsBtnStatus,
  );
  const setUpdateMemberDetailsBtnStatus = useStore(
    (state) => state.setUpdateMemberDetailsBtnStatus,
  );

  const clearShowMemberInfo = useStore((state) => state.clearShowMemberInfo);

  // setter functions to show modal
  const setConfirmModal = useStore((state) => state.setConfirmModal);
  const closeConfirmModal = useStore((state) => state.closeConfirmModal);
  const setModal = useStore((state) => state.setModal);

  // setter function to trigger fetch members
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );

  // todo: add loading state
  // function that updates the member details
  async function updateDetailsHandler() {
    const res = await updateMemberDetails(detailsInfo);
    if (!res.success) {
      return setModal(res);
    }
    setModal(res);
    closeConfirmModal();
    setFetchMembersTrigger();
    clearShowMemberInfo();
    setUpdateMemberDetailsBtnStatus(true);
  }

  function verifyInputHandler() {
    // validate the new member data
    const message = editMemberDetailsValidation(detailsInfo);
    if (!message.success) {
      return setModal(message);
    }

    // show confirmation message to make sure the user wants to update
    setConfirmModal({
      header: "Confirmation",
      message: "Are you sure you want to update this member's details?",
      success: true,
      action: () => updateDetailsHandler(),
    });
  }


  if (user.role !== "Admin") {
    return (
      <div className="rounded-md border mt-2 border-yellow-400 bg-yellow-50 p-3 text-xs text-yellow-700">
        Only <strong>administrators</strong> are authorized to edit or modify a
        member's details. Please contact an admin if changes are needed.
      </div>
    );
  }

  return (
    <div className="mt-3 flex w-full justify-end">
      <div className="flex h-full gap-2">
        {/* enable or disable the editing mode */}
        <button
          onClick={setEditDetails}
          className={`cursor-pointer rounded-sm border bg-gray-100 p-2 text-gray-600 ${editDetails ? "border-red-400 bg-red-100 text-red-500 hover:bg-red-200" : "hover:bg-gray border-gray-300"} `}
        >
          {editDetails ? <MdClose /> : <FiEdit />}
        </button>

        {/* update member info button */}
        <button
          disabled={updateMemberDetailsBtnStatus}
          onClick={verifyInputHandler}
          className={`rounded-sm border border-green-400 bg-green-100 p-2 text-xs text-green-700 ${updateMemberDetailsBtnStatus ? "cursor-not-allowed" : "cursor-pointer hover:bg-green-200"} `}
        >
          Update
        </button>
      </div>
    </div>
  );
};

const MemberDetails = () => {
  return (
    <section className="flex flex-col gap-2">
      <DetailsInfo />

      <MemberName />
      <AgeAndEmail />
      <div className="flex gap-3">
        <GenderDropdown />
        <MemberTypeDropdown />
      </div>
      <EditButton />
    </section>
  );
};

export default MemberDetails;
