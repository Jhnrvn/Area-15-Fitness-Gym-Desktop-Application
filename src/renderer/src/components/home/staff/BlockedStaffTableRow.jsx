// store
import useStore from "../../../store/global";
// services
import { unblockUser } from "../../../services/staff";

const BlockedStaffTableRow = ({ staff }) => {
  // state and setter from store
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setFetchStaffTrigger = useStore((state) => state.setFetchStaffTrigger);
  const setBlockedFetchTrigger = useStore(
    (state) => state.setBlockedFetchTrigger,
  );

  // unblock staff account
  const blockStaffHandler = async () => {
    const res = await unblockUser({ id: staff._id });

    // if unsuccessful, show error modal
    if (!res.success) {
      return setModal(res);
    }

    // show success modal
    setModal(res);
    setFetchStaffTrigger();
    setBlockedFetchTrigger();
  };

  // unblock staff account
  const unblockStaff = (e) => {
    e.stopPropagation();
    setModal({
      type: "confirm",
      message: `Are you sure you want to unblock
      ${staff.name.firstName} ${staff.name.lastName}?`,
      success: false,
    });

    // set the action to be performed on confirming the modal
    setModalAction(blockStaffHandler);
  };

  return (
    <tr className="cursor-pointer border-t border-gray-300 text-xs even:bg-gray-100">
      {/* Profile Picture */}
      <td className="p-2 text-center">
        <img
          src={staff.profile_picture}
          alt="staff avatar"
          className="mx-auto h-12 w-12 rounded-full object-cover"
        />
      </td>

      {/* Name */}
      <td className="p-4 text-center font-medium">
        {staff.name.firstName} {staff.name.lastName}
      </td>

      {/* Email */}
      <td className="p-2 text-center font-medium">{staff.email}</td>

      {/* Status */}
      <td className="p-2 text-center font-medium text-red-600">Blocked</td>

      {/* Unblock Button */}
      <td className="p-4 text-center font-medium">
        <button
          type="button"
          onClick={(e) => unblockStaff(e)}
          className="cursor-pointer rounded-sm bg-emerald-600 p-2 text-white transition duration-300 ease-in-out hover:bg-emerald-700"
        >
          Unblock
        </button>
      </td>
    </tr>
  );
};

export default BlockedStaffTableRow;
