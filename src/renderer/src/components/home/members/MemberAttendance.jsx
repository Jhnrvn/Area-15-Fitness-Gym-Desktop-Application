// react hooks
import { useState, useEffect } from "react";
// react router
import { Link } from "react-router";
// store
import useStore from "../../../store/global";
// components
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
// react icons
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
// helper
import {
  getRemainingDays,
  memberAttendanceChecker,
} from "./helpers/members.helper";
import { formatDate, getDate } from "../../../utils/date_helpers";
// api
import { memberClockIn, memberClockOut } from "../../../api/members";

const MemberAttendanceControls = () => {
  // for displaying loading spinner and disable the clock in/out buttons
  const [loading, setLoading] = useState(false);

  // state and setters from store
  const membersList = useStore((state) => state.membersList);
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const setModal = useStore((state) => state.setModal);
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );
  const displayUpdatedMemberInfo = useStore(
    (state) => state.displayUpdatedMemberInfo,
  );

  // checks if member has already clocked in
  const alreadyCheckIn = memberAttendanceChecker(showMemberInfo.attendance);

  // update the member displayed info after members list is updated
  useEffect(() => {
    displayUpdatedMemberInfo(showMemberInfo?._id);
  }, [membersList]);

  // clock in member
  async function clockIn() {
    try {
      setLoading(true);
      const res = await memberClockIn(showMemberInfo?._id);
      if (!res.success) {
        const error = new Error(res.message);
        throw error;
      }
      // trigger refetching of all members  to display updated info
      setFetchMembersTrigger();
      setModal(res);
    } catch (error) {
      return setModal({
        header: "Error! ",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  }

  // clock out member
  async function clockOut() {
    try {
      setLoading(true);
      const res = await memberClockOut(showMemberInfo?._id);
      if (!res.success) {
        const error = new Error(res.message);
        throw error;
      }

      // trigger refetching of all members  to display updated info
      setFetchMembersTrigger();
      setModal(res);
    } catch (error) {
      return setModal({
        header: "Error! ",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      {alreadyCheckIn.length > 0 ? (
        <ActionBtn
          text={loading ? "" : "Time Out"}
          disabled={loading}
          onClick={() => clockOut()}
          className="bg-a15fg-black text-white hover:bg-black"
        >
          {loading ? (
            <Spinner className="fill-a15fg-yellow size-7" />
          ) : (
            <IoMdCheckmarkCircleOutline className="size-5" />
          )}
        </ActionBtn>
      ) : (
        <ActionBtn
          text={loading ? "" : "Time In"}
          disabled={loading}
          onClick={() => clockIn()}
          className="bg-a15fg-black text-white hover:bg-black"
        >
          {loading ? (
            <Spinner className="fill-a15fg-yellow size-7" />
          ) : (
            <IoMdCheckmarkCircleOutline className="size-5" />
          )}
        </ActionBtn>
      )}
    </div>
  );
};

const AttendanceHeader = () => {
  // state from store
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const status = getRemainingDays(showMemberInfo?.currentPlan?.endDate);

  return (
    <div className="flex w-full items-center">
      <div className="w-full">
        <h1 className="text-lg font-semibold">Attendance Management</h1>
        <p className="text-xs text-gray-600 italic">Only last 10 days will be displayed </p>
      </div>
      <div className="flex w-1/2 justify-end">
        {/* show clock in/out buttons if member is active else show renew membership button */}
        {status ? (
          <MemberAttendanceControls />
        ) : (
          <Link to="/members/all-members/member-membership" className="w-full">
            <ActionBtn
              text={false ? "" : "Renew Membership"}
              disabled={false}
              className="bg-red-500 text-white hover:bg-red-600"
            />
          </Link>
        )}
      </div>
    </div>
  );
};

const AttendanceTable = () => {
  // state from store
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const attendance = showMemberInfo?.attendance;
  const len = attendance.length;
  return (
    <div>
      <h2>Member Attendance</h2>
      <table className="w-full table-fixed border-collapse border border-gray-100">
        <thead className="bg-a15fg-black text-white">
          <tr className="text-sm font-light">
            <th className="text-a15fg-yellow p-2 font-medium">Date</th>
            <th className="text-a15fg-yellow p-2 font-medium">Time in</th>
            <th className="text-a15fg-yellow p-2 font-medium">Time out</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {/* display member attendance history */}
          {len > 0 ? (
            attendance.map((att) => {
              return (
                <tr
                  key={att._id}
                  className="text-xs odd:bg-gray-100 even:bg-white"
                >
                  <td className="p-2">{formatDate(att.time_in)}</td>
                  <td className="p-2">{getDate(att.time_in)}</td>
                  <td className="p-2">{getDate(att.time_out)}</td>
                </tr>
              );
            })
          ) : (
            <tr className="text-center text-xs odd:bg-gray-100 even:bg-white">
              <td colSpan={3} className="p-2">
                Nothing to display
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// member new attendance main component
const MemberAttendance = () => {
  return (
    <section className="flex w-full flex-col gap-5">
      <AttendanceHeader />
      <AttendanceTable />
    </section>
  );
};

export default MemberAttendance;
