// react hooks
import { useState, useEffect } from "react";
// store
import useStore from "../../../store/global";
// components
import Spinner from "../../ui/Spinner";
// react icons
import {
  MdOutlineArrowBackIosNew,
  MdOutlineArrowForwardIos,
} from "react-icons/md";

const PaginationButtons = () => {
  // disable button state
  const [disablePreviousButton, setDisablePreviousButton] = useState(false);
  const [disableNextButton, setDisableNextButton] = useState(false);

  // state and setter from store
  const memberListPage = useStore((state) => state.memberListPage);
  const incrementMemberListPage = useStore(
    (state) => state.incrementMemberListPage,
  );
  const decrementMemberListPage = useStore(
    (state) => state.decrementMemberListPage,
  );
  const membersList = useStore((state) => state.membersList);
  const loadingMembers = useStore((state) => state.loadingMembers);

  // re-enable previous when done loading
  useEffect(() => {
    if (!loadingMembers && disablePreviousButton) {
      setDisablePreviousButton(false);
    }
  }, [loadingMembers, disablePreviousButton]);

  // re-enable next when done loading
  useEffect(() => {
    if (!loadingMembers && disableNextButton) {
      setDisableNextButton(false);
    }
  }, [loadingMembers, disableNextButton]);

  // function to handle previous page
  const previousPageHandler = () => {
    if (memberListPage > 1) {
      decrementMemberListPage();
      setDisablePreviousButton(true);
    }
  };

  // function to handle next page
  const nextPageHandler = () => {
    if (memberListPage >= membersList?.pages) {
      return;
    } else {
      incrementMemberListPage();
      setDisableNextButton(true);
    }
  };

  useEffect(() => {}, [membersList, loadingMembers]);

  return (
    <div className="flex w-full items-center justify-between py-1">
      <div className="flex items-center gap-2">
        {/* previous button */}
        <button
          type="button"
          title="Previous Page"
          onClick={previousPageHandler}
          disabled={disablePreviousButton || memberListPage <= 1}
          className="ease-in-ou t flex h-9 w-15 cursor-pointer items-center justify-center rounded-md border border-gray-300 px-5 py-2 transition-colors duration-300 hover:bg-gray-100"
        >
          {disablePreviousButton ? (
            <Spinner className="fill-a15fg-yellow-dark size-5" />
          ) : (
            <MdOutlineArrowBackIosNew className="size-4" />
          )}
        </button>

        {/* next button */}
        <button
          type="button"
          title="Next Page"
          onClick={nextPageHandler}
          disabled={disableNextButton || memberListPage >= membersList?.pages}
          className="bg-a15fg-yellow hover:bg-a15fg-yellow-dark flex h-9 w-15 cursor-pointer items-center justify-center rounded-md px-5 py-2 transition-colors duration-300 ease-in-out"
        >
          {disableNextButton ? (
            <Spinner className="fill-a15fg-black size-4" />
          ) : (
            <MdOutlineArrowForwardIos className="size-4" />
          )}
        </button>
      </div>

      <div className="text-sm">
        <p>
          Page {membersList?.page} of {membersList?.pages} pages
        </p>
      </div>
    </div>
  );
};

export default PaginationButtons;
