// store
import useStore from "../../../../store/global";
// react icons
import { MdDeleteForever } from "react-icons/md";
// utils
import { getDate } from "../../../../utils/date_helpers";
// services
import { deleteAttendance } from "../../../../services/members";

const AttendanceTableRow = ({ att }) => {
  const { firstName, lastName, member_type } = att.member;

  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );

  const deleteMemberAttHandler = async () => {
    try {
      const res = await deleteAttendance(att._id);
      console.log(res);
      if (!res.success) {
        throw new Error(res.message);
      }

      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });
      setFetchMembersTrigger();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    }
  };

  const deleteAttHandler = () => {
    setModal({
      message: "Are you sure you want to delete this attendance?",
      type: "warning",
      success: false,
    });
    setModalAction(() => {
      deleteMemberAttHandler();
    });
  };

  return (
    <tr className="transition-colors duration-300 ease-in-out odd:bg-gray-100 even:bg-white hover:bg-gray-200">
      <td className="p-3 text-center text-xs">{firstName + " " + lastName}</td>
      <td className="hidden p-3 text-center text-xs xl:table-cell">
        {member_type}
      </td>
      <td className="p-3 text-center text-xs">
        {att.member?.currentPlan?.plan?.plan_name}
      </td>
      <td className="p-3 text-center text-xs">{getDate(att.time_in)}</td>
      <td className="p-3 text-center text-xs">{getDate(att.time_out)}</td>
      <td className="flex items-center justify-center p-3 text-center text-xs">
        <MdDeleteForever
          onClick={deleteAttHandler}
          className="size-6 cursor-pointer text-red-500 transition-colors duration-300 hover:text-red-600"
        />
      </td>
    </tr>
  );
};

export default AttendanceTableRow;
