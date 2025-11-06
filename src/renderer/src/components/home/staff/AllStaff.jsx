// store
import useStore from "../../../store/global";
// components
import StaffListTableRow from "./StaffListTableRow";
import NothingToDisplay from "../../ui/NothingToDisplay";
import { RefreshBtn } from "../../ui/Buttons";
// react icons
import { RiAdminFill } from "react-icons/ri";

// all staff table header
const AllStaffHeader = () => {
  const setFetchStaffTrigger = useStore((state) => state.setFetchStaffTrigger);

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <RiAdminFill className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">Gym Staff Table</h2>
          <p className="text-xs text-gray-600">list of gym staff members</p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <RefreshBtn
          className="hover:bg-gray-200"
          onClick={setFetchStaffTrigger}
        />
      </div>
    </div>
  );
};

// staff list table
const StaffListTable = () => {
  const staffList = useStore((state) => state.staffList);
  const len = staffList.length;

  return (
    <div className="flex flex-col gap-3 p-3">
      <AllStaffHeader />
      <div className="min-h-120">
        <table className="w-full table-fixed border-collapse border border-gray-300">
          <thead>
            <tr className="bg-a15fg-black text-xs text-white">
              <th className="w-40 p-5 font-medium"></th>
              <th className="w-40 p-5 font-medium">Permission</th>
              <th className="p-5 font-medium">Name</th>
              <th className="p-5 font-medium">Email</th>
              <th className="p-5 font-medium">Status</th>
              <th className="w-40 p-5 font-medium">Block</th>
            </tr>
          </thead>
          <tbody>
            {len > 0
              ? staffList.map((staff) => {
                  return <StaffListTableRow key={staff._id} staff={staff} />;
                })
              : null}
          </tbody>
        </table>
        <div>
          {len > 0 ? null : (
            <div className="flex justify-end pt-20">
              <NothingToDisplay text="No Staff" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// all staff
const AllStaff = () => {
  return (
    <section className="flex h-full w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <StaffListTable />
    </section>
  );
};

export default AllStaff;
