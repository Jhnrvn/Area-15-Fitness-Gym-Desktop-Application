// react hooks
import { useState, useEffect, useCallback } from "react";
// store
import useStore from "../../../store/global";
// for debouncing
import debounce from "lodash.debounce";
// react icons
import { LiaSearchSolid } from "react-icons/lia";

const SearchProduct = () => {
  // query state
  const [query, setQuery] = useState("");

  // action from store (member slice)
  const setSearchProduct = useStore((state) => state.setSearchProduct);
  const clearProduct = useStore((state) => state.clearProduct);

  // debounce search
  const debounceSearch = useCallback(
    debounce((search) => {
      setSearchProduct(search);
    }, 1000),
    [],
  );

  // watch for changes in query
  useEffect(() => {
    clearProduct();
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

export default SearchProduct;
