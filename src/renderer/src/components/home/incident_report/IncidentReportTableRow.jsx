// store
import useStore from "../../../store/global";

// utils
import { formatDate, getDate } from "../../../utils/date_helpers";

// render incident severity badge
const IncidentSeverityLevel = ({ severity }) => {
  switch (severity) {
    case "low":
      return (
        <div className="flex w-20 items-center gap-2 rounded-md p-1 px-2 text-center">
          <div className="size-2 rounded-full border border-emerald-500 bg-emerald-600"></div>
          <p className="">Minor</p>
        </div>
      );

    case "medium":
      return (
        <div className="flex w-25 items-center gap-2 rounded-md p-1 px-2 text-center">
          <div className="size-2 rounded-full border border-yellow-500 bg-yellow-500"></div>
          <p className="">Moderate</p>
        </div>
      );

    case "high":
      return (
        <div className="flex w-25 items-center gap-2 rounded-md p-1 px-2 text-center">
          <div className="size-2 rounded-full border border-red-500 bg-red-500"></div>
          <p className="">Serious</p>
        </div>
      );
    default:
      break;
  }
};

// render incident status badge
const IncidentStatus = ({ status }) => {
  if (status) {
    return (
      <div className="w-20 rounded-sm border border-emerald-300 bg-emerald-50 p-1">
        <p className="text-emerald-600">Resolved</p>
      </div>
    );
  } else {
    return (
      <div className="w-20 rounded-sm border border-red-300 bg-red-50 p-1 text-red-600">
        <p className="text-red-500">Unresolved</p>
      </div>
    );
  }
};

const IncidentReportTableRow = ({ incidentReport }) => {
  // setter from incident report store (slice)
  const setIncidentReportInfo = useStore(
    (state) => state.setIncidentReportInfo,
  );

  const viewIncidentReportHandler = (e) => {
    if (e.target.tagName !== undefined) {
      return setIncidentReportInfo(incidentReport);
    }
  };

  return (
    <tr
      onClick={(e) => viewIncidentReportHandler(e)}
      className="cursor-pointer border-t border-gray-300 text-xs transition-colors duration-300 even:bg-gray-100 hover:bg-gray-200"
    >
      <td className="text-center font-medium">
        {incidentReport.incident_type}
      </td>
      <td className="gap-4 p-2 text-center font-medium">
        <p>{incidentReport.reporter_name}</p>
      </td>
      <td className="items-center text-center font-medium">
        <p>{formatDate(incidentReport.createdAt)}</p>
      </td>
      <td className="p-6 text-center font-medium">
        <p>{getDate(incidentReport.incident_date)}</p>
      </td>
      <td className="items-center font-medium">
        <div className="flex justify-center">
          <p>{formatDate(incidentReport.resolved_date)}</p>
        </div>
      </td>
      <td className="items-center font-medium">
        <div className="flex justify-center">
          <p>{getDate(incidentReport.resolved_date)}</p>
        </div>
      </td>
      <td className="items-center font-medium">
        <div className="flex justify-center">
          <IncidentSeverityLevel severity={incidentReport.severity_level} />
        </div>
      </td>
      <td className="text-center font-medium">
        <div className="flex justify-center">
          <IncidentStatus status={incidentReport.status} />
        </div>
      </td>
    </tr>
  );
};

export default IncidentReportTableRow;
