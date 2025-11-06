// store
import useStore from "../../../store/global";
// react icons
import {
  MdOutlineArrowBackIosNew,
  MdOutlineArrowForwardIos,
} from "react-icons/md";

const PaginationButtons = () => {
  // state and setter from store
  const incidentListsPage = useStore((state) => state.incidentListsPage);
  const incrementIncidentListsPage = useStore(
    (state) => state.incrementIncidentListsPage,
  );
  const decrementIncidentListsPage = useStore(
    (state) => state.decrementIncidentListsPage,
  );
  const incidentReportLists = useStore((state) => state.incidentReportLists);

  // function to handle previous page
  const previousPageHandler = () => {
    if (incidentListsPage > 1) {
      decrementIncidentListsPage();
    }
  };

  // function to handle next page
  const nextPageHandler = () => {
    if (incidentListsPage >= incidentReportLists?.pages) {
      return;
    } else {
      incrementIncidentListsPage();
    }
  };

  return (
    <div className="flex w-full items-center justify-between p-1">
      <div className="flex gap-2">
        {/* previous button */}
        <button
          type="button"
          onClick={previousPageHandler}
          className="flex h-9 w-15 cursor-pointer items-center justify-center rounded-md border border-gray-300 px-5 py-2 transition-colors duration-300 ease-in-out hover:bg-gray-100"
        >
          <MdOutlineArrowBackIosNew className="size-4" />
        </button>

        {/* next button */}
        <button
          type="button"
          onClick={nextPageHandler}
          className="bg-a15fg-yellow hover:bg-a15fg-yellow-dark flex h-9 w-15 cursor-pointer items-center justify-center rounded-md px-5 py-2 transition-colors duration-300 ease-in-out"
        >
          <MdOutlineArrowForwardIos className="size-4" />
        </button>
      </div>
      <div className="text-sm">
        <p>
          Page {incidentReportLists?.page} of {incidentReportLists?.pages} pages
        </p>
      </div>
    </div>
  );
};

export default PaginationButtons;
