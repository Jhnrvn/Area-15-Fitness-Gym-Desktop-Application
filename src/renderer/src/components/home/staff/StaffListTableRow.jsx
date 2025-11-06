// store
import useStore from "../../../store/global";
// react icons
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6";
// services
import { blockUser } from "../../../services/staff";

const ActiveStatus = ({ active }) => {
  if (active) {
    return <p className="text-sm text-emerald-600 italic">Active</p>;
  }
  return <p className="text-sm text-red-600 italic">Inactive</p>;
};

const StaffListTableRow = ({ staff }) => {
  // state and setter from store
  const setStaff_id = useStore((state) => state.setStaff_id);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setFetchStaffTrigger = useStore((state) => state.setFetchStaffTrigger);
  const setBlockedFetchTrigger = useStore(
    (state) => state.setBlockedFetchTrigger,
  );

  const permissionHandler = (e) => {
    if (e.target.tagName !== undefined) {
      return setStaff_id({ id: staff._id, isPermitted: staff.isPermitted });
    }
  };

  const blockStaffHandler = async () => {
    const res = await blockUser({ id: staff._id });

    // if unsuccessful, show error modal
    if (!res.success) {
      return setModal(res);
    }

    // show success modal
    setModal(res);
    setFetchStaffTrigger();
    setBlockedFetchTrigger();
  };

  const blockStaff = (e) => {
    e.stopPropagation();
    setModal({
      type: "confirm",
      message: `Are you sure you want to block
      ${staff.name.firstName} ${staff.name.lastName}?`,
      success: false,
    });

    // set the action to be performed on confirming the modal
    setModalAction(blockStaffHandler);
  };

  return (
    <tr
      onClick={(e) => permissionHandler(e)}
      className="cursor-pointer border-t border-gray-300 text-xs transition-colors duration-300 even:bg-gray-100 hover:bg-gray-200"
    >
      {/* Profile Picture */}
      <td className="p-2 text-center">
        <img
          src={staff.profile_picture}
          alt="staff avatar"
          className="mx-auto h-12 w-12 rounded-full object-cover"
        />
      </td>

      {/* Permission Icon */}
      <td className="p-2 text-center">
        {staff.isPermitted ? (
          <FaCircleCheck
            title="Permitted"
            className="mx-auto size-5 text-emerald-600"
          />
        ) : (
          <FaCircleXmark
            title="Not Permitted"
            className="mx-auto size-5 text-red-600"
          />
        )}
      </td>

      {/* Name */}
      <td className="p-2 text-center font-medium">
        {staff.name.firstName} {staff.name.lastName}
      </td>

      {/* Email */}
      <td className="p-2 text-center font-medium">{staff.email}</td>

      {/* Active Status */}
      <td className="p-2 text-center font-medium">
        <ActiveStatus active={staff.active} />
      </td>

      {/* Block Button */}
      <td className="p-2 text-center">
        <button
          type="button"
          onClick={(e) => blockStaff(e)}
          className="cursor-pointer rounded-sm bg-red-600 p-2 text-white transition duration-300 ease-in-out hover:bg-red-700"
        >
          Block
        </button>
      </td>
    </tr>
  );
};

export default StaffListTableRow;
