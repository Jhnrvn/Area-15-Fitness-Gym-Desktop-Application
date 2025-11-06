// react hooks
import { useState, useEffect, useCallback } from "react";
// store
import useStore from "../../../store/global";
// for debouncing
import debounce from "lodash.debounce";
// react icons
import { LiaSearchSolid } from "react-icons/lia";

const SearchEquipment = () => {
  // query state
  const [query, setQuery] = useState("");

  const setSearchEquipment = useStore((state) => state.setSearchEquipment);

  // debounce search
  const debounceSearch = useCallback(
    debounce((search) => {
      setSearchEquipment(search);
    }, 1000),
    [],
  );

  // watch for changes in query
  useEffect(() => {
    debounceSearch(query);
  }, [query]);

  return (
    <div className="relative">
      <button type="button" className="absolute h-full px-2">
        <LiaSearchSolid />
      </button>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="focus:outline-a15fg-black h-8 w-100 rounded-xs px-10 text-sm ring-1 ring-gray-300"
      />
    </div>
  );
};

export default SearchEquipment;
