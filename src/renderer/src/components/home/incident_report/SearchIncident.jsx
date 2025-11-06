// react hooks
import { useState, useEffect, useCallback } from "react";
// store
import useStore from "../../../store/global";
// for debouncing
import debounce from "lodash.debounce";
// react icons
import { LiaSearchSolid } from "react-icons/lia";

const SearchIncident = () => {
  // query state
  const [query, setQuery] = useState("");

  // setter from store (member slice)
  const resetIncidentListsPage = useStore(
    (state) => state.resetIncidentListsPage,
  );
  const setSearchIncidentLists = useStore((state) => state.setSearchIncidentLists);

  // debounce search
  const debounceSearch = useCallback(
    debounce((search) => {
      setSearchIncidentLists(search);
    }, 500),
    [],
  );

  // watch for changes in query
  useEffect(() => {
    resetIncidentListsPage();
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

export default SearchIncident;
