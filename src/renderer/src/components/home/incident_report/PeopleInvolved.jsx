// store
import useStore from "../../../store/global";

const MemberInvolvedInput = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  return (
    <div className="flex gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="member_name" className="text-sm font-medium">
          Member Name{" "}
          <span className="text-sm font-light text-gray-700 italic">
            (If there were any)
          </span>
        </label>
        <input
          type="text"
          id="member_name"
          name="member_name"
          placeholder="Enter member name"
          value={incidentReport?.member_name || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please select the incident type
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="member_contact" className="text-sm font-medium">
          Member Contact
        </label>
        <input
          type="text"
          id="member_contact"
          name="member_contact"
          placeholder="e.g. 09123456789"
          value={incidentReport?.member_contact || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide your full name fo the reporter.
        </p>
      </div>
    </div>
  );
};

const WitnessInput = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  return (
    <div className="flex gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="witness_name" className="text-sm font-medium">
          Witness Name{" "}
          <span className="text-sm font-light text-gray-700 italic">
            (If there were witness)
          </span>
        </label>
        <input
          type="text"
          id="witness_name"
          name="witness_name"
          placeholder="Enter witness name"
          value={incidentReport?.witness_name || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide your full name fo the reporter.
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="witness_contact" className="text-sm font-medium">
          Witness Contact
        </label>
        <input
          type="text"
          id="witness_contact"
          name="witness_contact"
          placeholder="e.g. 09123456789"
          value={incidentReport?.witness_contact || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide your full name fo the reporter.
        </p>
      </div>
    </div>
  );
};

const PeopleInvolved = () => {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-a15fg-black w-full p-3 text-white">
        <h1 className="font-semibold">People Involved</h1>
        <p className="text-xs">
          People involved in the incident. Fields marked with ({" "}
          <span className="text-red-400"> *</span> ) are required.
        </p>
      </div>
      <MemberInvolvedInput />
      <WitnessInput />
    </div>
  );
};

export default PeopleInvolved;
