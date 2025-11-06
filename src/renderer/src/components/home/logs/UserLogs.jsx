// store
import useStore from "../../../store/global";
// components
import { RefreshBtn } from "../../ui/Buttons";
import NothingToDisplay from "./../../../pages/NothingToDisplay";
import LogsTableRow from "./LogsTableRow";
import { UserFilter, DateFilter } from "./LogFilters";
// react icons
import { LuLogs } from "react-icons/lu";

const LogsListHeader = () => {
  // action from store (logs slice)
  const setLogsFetchTrigger = useStore((state) => state.setLogsFetchTrigger);

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <LuLogs className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">User Audit Logs</h2>
          <p className="text-xs text-gray-600">
            list of all user audit logs logs
          </p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <UserFilter />
        <DateFilter />
        <RefreshBtn
          className="hover:bg-gray-200"
          onClick={(e) => setLogsFetchTrigger(e)}
        />
      </div>
    </div>
  );
};

const LogsListTable = () => {
  // state from store (logs slice)
  const auditLogs = useStore((state) => state.auditLogs);

  if (!auditLogs) return null;

  const len = auditLogs.data.length;

  return (
    <div className="flex flex-col gap-3 p-3">
      <LogsListHeader />
      <div className="max-h-180 overflow-scroll">
        <table className="w-full table-fixed border-collapse border border-gray-300">
          <thead className="sticky top-0 left-0">
            <tr className="bg-a15fg-black text-xs text-white">
              <th className="w-30 p-5 font-medium">Action</th>
              <th className="w-full p-5 font-medium"> Action By </th>
              <th className="w-full p-5 font-medium">Message</th>
              <th className="w-full p-5 font-medium">Member</th>
              <th className="w-full p-5 font-medium">Plan</th>
              <th className="w-full p-5 font-medium">Product</th>
              <th className="w-30 p-5 font-medium">Amount</th>
              <th className="w-30 p-5 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {len > 0
              ? auditLogs.data.map((log) => {
                  return <LogsTableRow key={log._id} log={log} />;
                })
              : null}
          </tbody>
        </table>
        {len > 0 ? null : <NothingToDisplay text="No Logs to display" />}
      </div>
    </div>
  );
};

const UserLogs = () => {
  return (
    <section className="flex h-full min-h-150 w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <LogsListTable />
    </section>
  );
};

export default UserLogs;
