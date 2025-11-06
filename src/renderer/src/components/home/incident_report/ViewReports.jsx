// store
import useStore from "../../../store/global";
// component
import SearchIncident from "./SearchIncident";
import NothingToDisplay from "../../../pages/NothingToDisplay";
import NoIncidentReport from "./NoIncidentReport";
import { RefreshBtn } from "../../ui/Buttons";
import IncidentReportTableRow from "./IncidentReportTableRow";
import PaginationButtons from "./PaginationButtons";
// react icons
import { MdReport } from "react-icons/md";

const ViewReportsHeader = () => {
  const setIncidentReportFetchTrigger = useStore(
    (state) => state.setIncidentReportFetchTrigger,
  );

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <MdReport className="size-7 text-red-600" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">View Report</h2>
          <p className="text-xs text-gray-600">List of all incident reports</p>
        </div>
      </div>

      <div className="flex h-full gap-3">
        <SearchIncident />
        <RefreshBtn
          className="hover:bg-gray-200"
          onClick={setIncidentReportFetchTrigger}
        />
      </div>
    </div>
  );
};

const ViewReports = () => {
  // todo: create a no incident report component
  // state from incident report store (slice)
  const incidentReportLists = useStore((state) => state.incidentReportLists);
  const len = incidentReportLists?.data.length;

  return (
    <section className="flex h-full w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <div className="flex flex-col gap-3 p-3">
        <ViewReportsHeader />
        <div className="min-h-120 overflow-scroll">
          <table className="w-full table-fixed border-collapse border border-gray-300">
            <thead className="sticky top-0 left-0">
              <tr className="bg-a15fg-black text-xs text-white">
                <th className="p-5 font-medium">Incident</th>
                <th className="p-5 font-medium">Reported By</th>
                <th className="p-5 font-medium">Date of Incident</th>
                <th className="p-5 font-medium">Time of Incident</th>
                <th className="p-5 font-medium">Resolved Date</th>
                <th className="p-5 font-medium">Resolved Time</th>
                <th className="w-40 p-5 font-medium">Severity</th>
                <th className="w-30 p-5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {len > 0
                ? incidentReportLists?.data.map((incidentReport) => {
                    return (
                      <IncidentReportTableRow
                        key={incidentReport._id}
                        incidentReport={incidentReport}
                      />
                    );
                  })
                : null}
            </tbody>
          </table>
          {len === 0 ? (
            <NothingToDisplay
              text="No Report to display"
              subtext="No incident reports to display"
            />
          ) : null}
        </div>
        <PaginationButtons />
      </div>
    </section>
  );
};

export default ViewReports;
