// store
import useStore from "../../../store/global";

const IncidentTimeAndDate = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  return (
    <div className="flex w-full gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="incident_date" className="text-sm font-medium">
          Incident Date <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="date"
          id="incident_date"
          name="incident_date"
          value={incidentReport?.incident_date || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please input the date of the incident
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="incident_time" className="text-sm font-medium">
          Incident Time <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="time"
          id="incident_time"
          name="incident_time"
          value={incidentReport?.incident_time || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please input the time of the incident
        </p>
      </div>
    </div>
  );
};

const LocationAndType = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  // incident categories
  const incidentCategories = [
    { value: "injury", label: "Injury Incident" },
    { value: "equipment_failure", label: "Equipment Failure" },
    { value: "facility_issue", label: "Facility or Infrastructure Issue" },
    { value: "health_safety", label: "Health and Safety Incident" },
    { value: "security", label: "Security Incident" },
    { value: "customer_service", label: "Customer Service Incident" },
    { value: "system_technical", label: "System or Technical Incident" },
    { value: "environmental", label: "Environmental Incident" },
    { value: "maintenance", label: "Maintenance Incident" },
    { value: "emergency", label: "Emergency Incident" },
  ];

  return (
    <div className="flex w-full gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="location" className="text-sm font-medium">
          Location <span className="font-extrabold text-red-500">*</span>
        </label>
        <select
          name="location"
          id="location"
          value={incidentReport?.location || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        >
          <option value="">Select location</option>
          <option value="Area 15 Fitness Gym">Area 15 Fitness Gym</option>
        </select>
        <p className="text-xs font-medium text-gray-700">
          Please select the location of the incident
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="incident_type" className="text-sm font-medium">
          Incident Type <span className="font-extrabold text-red-500">*</span>
        </label>
        <select
          name="incident_type"
          id="incident_type"
          value={incidentReport?.incident_type || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        >
          <option value="">-- Select Incident Type --</option>

          {incidentCategories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
          <option value="Other">Other (Specify)</option>
        </select>
        <p className="text-xs font-medium text-gray-700">
          Please select the incident type
        </p>
      </div>
    </div>
  );
};

const SeverityAndDescription = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  return (
    <div className="grid grid-cols-3 gap-5">
      <div className="flex w-full flex-col gap-1">
        <p htmlFor="firstName" className="text-sm font-medium">
          Severity Level <span className="font-extrabold text-red-500">*</span>
        </p>
        <ul className="flex flex-col gap-2 p-3 pl-10">
          <li className="flex items-center gap-2">
            <input
              type="radio"
              name="severity_level"
              id="low"
              value={"low"}
              onChange={(e) => setIncidentReport(e)}
              className="size-4 accent-green-600"
            />
            <label htmlFor="low" className="text-sm font-medium text-green-600">
              Low - Minor issue
            </label>
          </li>
          <li className="flex items-center gap-2">
            <input
              type="radio"
              name="severity_level"
              id="medium"
              value={"medium"}
              onChange={(e) => setIncidentReport(e)}
              className="size-4 accent-amber-600"
            />
            <label
              htmlFor="medium"
              className="text-sm font-medium text-yellow-600"
            >
              Medium - Moderate concern
            </label>
          </li>
          <li className="flex items-center gap-2">
            <input
              type="radio"
              name="severity_level"
              id="high"
              value={"high"}
              onChange={(e) => setIncidentReport(e)}
              className="size-4 accent-red-600"
            />
            <label htmlFor="high" className="text-sm font-medium text-red-600">
              High - Serious incident
            </label>
          </li>
        </ul>

        <p className="text-xs font-medium text-gray-700">
          Please input the date and time of the incident
        </p>
      </div>
      <div className="col-span-2 flex w-full flex-col gap-1">
        <label htmlFor="incident_description" className="text-sm font-medium">
          Incident Description{" "}
          <span className="font-extrabold text-red-500">*</span>
        </label>
        <textarea
          id="incident_description"
          name="incident_description"
          placeholder="Enter plan description"
          value={incidentReport?.incident_description || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-full w-full rounded-sm bg-gray-50 p-3 text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        ></textarea>
        <p className="text-xs font-medium text-gray-700">
          Provide additional details about the incident
        </p>
      </div>
    </div>
  );
};

const IncidentDetails = () => {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-a15fg-black w-full p-3 text-white">
        <h1 className="font-semibold">Incident Details</h1>
        <p className="text-xs">
          Incident details and description. Fields marked with ({" "}
          <span className="text-red-400"> *</span> ) are required.
        </p>
      </div>
      <div className="flex w-full gap-5">
        <IncidentTimeAndDate />
        <LocationAndType />
      </div>
      <SeverityAndDescription />
    </div>
  );
};

export default IncidentDetails;
