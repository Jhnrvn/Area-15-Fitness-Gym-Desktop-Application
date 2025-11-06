// store
import useStore from "../../../store/global";
// components
import Loading from "../../ui/Loading";
import NothingToDisplay from "./../../../pages/NothingToDisplay";
import { MemberPopupMain } from "./PopupComponents"; // a component shows when you click the member
import { RefreshBtn } from "../../ui/Buttons";
import SearchMembers, { SortByAttendanceStatus } from "./SearchMembers";
import MembersListTableRow from "../../ui/MembersListTableRow";
import PaginationButtons from "./PaginationButtons";
// react icons
import { MdFormatListBulleted } from "react-icons/md";

const MemberListHeader = () => {
  // actions from store (member slice)
  const setRefreshMembers = useStore((state) => state.setRefreshMembers);

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <MdFormatListBulleted className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">Gym Member Table</h2>
          <p className="text-xs text-gray-600">list of gym members</p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <SortByAttendanceStatus />
        <SearchMembers />
        <RefreshBtn
          onClick={(e) => setRefreshMembers(e)}
          className="hover:bg-gray-200"
        />
      </div>
    </div>
  );
};

const MembersListTable = () => {
  const membersList = useStore((state) => state.membersList);
  const data = membersList?.data;
  const len = data?.length;
  const showMemberInfo = useStore((state) => state.showMemberInfo);

  return (
    <div className="flex flex-col gap-3 p-3">
      {showMemberInfo && <MemberPopupMain member={showMemberInfo} />}
      <MemberListHeader />
      <div className="min-h-150 overflow-scroll">
        <table className="w-full table-fixed border-collapse border border-gray-300">
          <thead className="sticky top-0 left-0">
            <tr className="bg-a15fg-black text-xs text-white">
              <th className="w-25 p-5 font-medium"></th>
              <th className="p-5 font-medium">Name</th>
              <th className="w-40 p-5 font-medium">Member Type</th>
              <th className="p-5 font-medium">Membership Plan</th>
              <th className="p-5 font-medium">Plan Status</th>

              <th className="w-25 p-5 font-medium">In</th>
              <th className="w-25 p-5 font-medium">Out</th>
              <th className="w-25 p-5 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {len > 0
              ? data.map((member) => {
                  return (
                    <MembersListTableRow key={member._id} member={member} />
                  );
                })
              : null}
          </tbody>
        </table>
        {len > 0 ? null : <NothingToDisplay text="No Members to display" />}
      </div>
      <PaginationButtons />
    </div>
  );
};

const AllMembers = () => {
  return (
    <section className="flex h-full w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <MembersListTable />
    </section>
  );
};

export default AllMembers;
