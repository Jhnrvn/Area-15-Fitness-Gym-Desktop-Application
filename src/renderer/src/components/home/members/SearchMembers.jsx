// react hooks
import { useState, useEffect, useCallback } from "react";
// store
import useStore from "../../../store/global";
// for debouncing
import debounce from "lodash.debounce";
// react icons
import { LiaSearchSolid } from "react-icons/lia";

const SearchMembers = () => {
  // query state
  const [query, setQuery] = useState("");

  // setter from store (member slice)
  const resetMembersList = useStore((state) => state.resetMembersList);
  const setSearchMember = useStore((state) => state.setSearchMember);

  // debounce search
  const debounceSearch = useCallback(
    debounce((search) => {
      setSearchMember(search);
    }, 500),
    [],
  );

  // watch for changes in query
  useEffect(() => {
    resetMembersList();
    debounceSearch(query);
  }, [query]);

  return (
    <div className="relative">
      <button type="button" className="absolute h-full px-2">
        <LiaSearchSolid />
      </button>
      <input
        type="text"
        id="search"
        name="search"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="focus:outline-a15fg-black h-8 w-100 rounded-xs px-10 text-sm ring-1 ring-gray-300"
      />
    </div>
  );
};

// sort by session status
const SortByAttendanceStatus = () => {
  const attendanceStatus = useStore((state) => state.attendanceStatus);
  const setAttendanceStatus = useStore((state) => state.setAttendanceStatus);

  return (
    <div className="flex items-center justify-center gap-2">
      <label htmlFor="user" className="text-xs font-medium">
        Session Status:
      </label>
      <select
        name="status"
        id="status"
        value={attendanceStatus}
        onChange={(e) => setAttendanceStatus(e)}
        className="focus:outline-a15fg-black h-8 w-35 cursor-pointer rounded-xs px-3 text-xs ring-1 ring-gray-300"
      >
        <option value="">All</option>
        <option value="done session">Done Session</option>
        <option value="working out">Working Out</option>
        <option value="not visited">Not Visited</option>
      </select>
    </div>
  );
};

export { SortByAttendanceStatus };
export default SearchMembers;
