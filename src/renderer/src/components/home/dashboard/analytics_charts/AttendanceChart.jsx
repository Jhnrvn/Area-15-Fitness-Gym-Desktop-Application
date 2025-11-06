// store
import useStore from "../../../../store/global";
// components
import AttendanceTableRow from "./AttendanceTableRow";
import NothingToDisplay from "../../../ui/NothingToDisplay";
import { DatePickerSelect } from "../Filters";

const Header = () => {
  return (
    <div className="mb-2 w-full rounded-sm border border-blue-400 bg-blue-50 p-3">
      <h2 className="font-semibold text-blue-700">Today's Attendance</h2>
      <p className="text-xs text-blue-700">
        View members who checked in and out today.
      </p>
    </div>
  );
};

const AttendanceFilter = () => {
  const attendanceDate = useStore((state) => state.attendanceDate);
  const setAttendanceDate = useStore((state) => state.setAttendanceDate);

  return (
    <DatePickerSelect
      attendanceDate={attendanceDate}
      setAttendanceDate={setAttendanceDate}
    />
  );
};
const AttendanceTable = () => {
  // state from store (member slice)
  const todaysAttendance = useStore((state) => state.todaysAttendance);

  if (!todaysAttendance) return null;

  const attendance = todaysAttendance.data;
  const len = attendance.length;

  return (
    <div className="max-h-90 overflow-scroll">
      {len > 0 ? (
        <table className="w-full table-fixed border-collapse">
          <thead className="sticky top-0 left-0 z-10 bg-white">
            <tr className="text-xs">
              <th className="p-3 font-medium">Name</th>
              <th className="hidden p-3 font-medium xl:block">Member Type</th>
              <th className="p-3 font-medium">Membership Plan</th>
              <th className="w-25 p-3 font-medium">In</th>
              <th className="w-25 p-3 font-medium">Out</th>
              <th className="w-20 p-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {len > 0
              ? attendance.map((att) => (
                  <AttendanceTableRow key={att._id} att={att} />
                ))
              : null}
          </tbody>
        </table>
      ) : (
        <NothingToDisplay
          text="No Attendance"
          subtext="No attendance for today"
        />
      )}
    </div>
  );
};

const AttendanceChart = () => {
  return (
    <div className="flex h-full w-full flex-col gap-1 rounded-sm border border-gray-300 md:p-3">
      <Header />
      <AttendanceFilter />
      <AttendanceTable />
    </div>
  );
};

export default AttendanceChart;
