// store
import useStore from "../../../store/global";

const ReporterDetails = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  return (
    <div className="flex gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="reporter_name" className="text-sm font-medium">
          Reporter Name <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="text"
          id="reporter_name"
          name="reporter_name"
          placeholder="Your full name"
          value={incidentReport?.reporter_name || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-100 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide your full name fo the reporter.
        </p>
      </div>
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="reporterRole" className="text-sm font-medium">
          Reporter Role <span className="font-extrabold text-red-500">*</span>
        </label>
        <select
          id="reporter_role"
          name="reporter_role"
          value={incidentReport?.reporter_role || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-100 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        >
          <option value="">Select role</option>
          <option value="Admin">Admin</option>
          <option value="Staff">Staff</option>
          <option value="Member">Member</option>
          <option value="Trainer">Trainer</option>
        </select>
        <p className="text-xs font-medium text-gray-700">
          Please select the role of the reporter
        </p>
      </div>
    </div>
  );
};

const ReportDateAndTime = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  return (
    <div className="flex gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="reportDateTime" className="text-sm font-medium">
          Report Date
          <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="date"
          id="report_date"
          name="report_date"
          value={incidentReport?.reportDateTime}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-100 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please input the date of the incident
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="reportDateTime" className="text-sm font-medium">
          Report Time
          <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="time"
          id="report_time"
          name="report_time"
          value={incidentReport?.reportDateTime}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-100 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please input the time of the incident
        </p>
      </div>
    </div>
  );
};

const ReportInformation = () => {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-a15fg-black w-full p-3 text-white">
        <h1 className="font-semibold">Report Information</h1>
        <p className="text-xs">
          Report details and incident information. Fields marked with
          <span className="text-red-400"> *</span> are required.
        </p>
      </div>
      <ReporterDetails />
      <ReportDateAndTime />
    </div>
  );
};

export default ReportInformation;
