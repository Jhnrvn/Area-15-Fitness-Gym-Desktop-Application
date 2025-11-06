// store
import useStore from "../../../store/global";
// components
import BlockedStaffTableRow from "./BlockedStaffTableRow";
import NothingToDisplay from "../../ui/NothingToDisplay";
import { RefreshBtn } from "../../ui/Buttons";

// react icons
import { FaDivide, FaUserTimes } from "react-icons/fa";

const BlockedStaffHeader = () => {
  const setBlockedFetchTrigger = useStore(
    (state) => state.setBlockedFetchTrigger,
  );
  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <FaUserTimes className="size-7 text-red-500" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">Blocked Staff Table</h2>
          <p className="text-xs text-gray-600">
            list of removed staff accounts
          </p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <RefreshBtn
          className="hover:bg-gray-200"
          onClick={setBlockedFetchTrigger}
        />
      </div>
    </div>
  );
};

const BlockStaffTable = () => {
  const blockedStaffList = useStore((state) => state.blockedStaffList);
  const len = blockedStaffList.length;

  return (
    <div className="flex flex-col gap-3 p-3">
      <BlockedStaffHeader />
      <div className="min-h-120">
        <table className="w-full table-fixed border-collapse border border-gray-300">
          <thead>
            <tr className="bg-a15fg-black text-xs text-white">
              <th className="p-5 font-medium"></th>
              <th className="p-5 font-medium">Name</th>
              <th className="p-5 font-medium">Email</th>
              <th className="p-5 font-medium">Status</th>
              <th className="w-40 p-5 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {len > 0
              ? blockedStaffList.map((staff) => {
                  return <BlockedStaffTableRow key={staff._id} staff={staff} />;
                })
              : null}
          </tbody>
        </table>
        <div>
          {len > 0 ? null : (
            <div className="flex justify-end pt-20">
              <NothingToDisplay text="No Blocked Staff" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const BlockedStaff = () => {
  return (
    <section className="flex h-full w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <BlockStaffTable />
    </section>
  );
};

export default BlockedStaff;
