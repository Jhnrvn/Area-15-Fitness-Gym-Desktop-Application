// store
import useStore from "../../../store/global";

const MedicalAttentionAndEquipment = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);
  const equipmentList = useStore((state) => state.equipmentList);

  const availableEquipment = equipmentList.map((equipment) => {
    return { value: equipment.equipment_name, label: equipment.equipment_name };
  });

  return (
    <div className="flex gap-5">
      <div className="flex w-full flex-col gap-1">
        <p className="text-sm font-medium">
          Is there any medical attention performed?{" "}
          <span className="text-sm font-light text-gray-700 italic">
            (If there were any)
          </span>
        </p>
        <ul className="flex h-10 gap-5 pl-10">
          <li className="flex items-center gap-2">
            <input
              type="checkbox"
              id="medical_attention"
              name="medical_attention"
              checked={incidentReport?.medical_attention || false}
              onChange={(e) => setIncidentReport(e)}
              className="size-4 accent-green-600"
            />
            <label htmlFor="medical_attention" className="text-sm font-medium">
              Medical Attention was provided
            </label>
          </li>
          <li className="flex items-center gap-2">
            <input
              type="checkbox"
              name="emergency_services"
              id="emergency_services"
              checked={incidentReport?.emergency_services || false}
              onChange={(e) => setIncidentReport(e)}
              className="size-4 accent-green-600"
            />
            <label htmlFor="emergency_services" className="text-sm font-medium">
              Emergency services were called
            </label>
          </li>
        </ul>

        <p className="text-xs font-medium text-gray-700">
          Select from the options
        </p>
      </div>
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="member_type" className="text-sm font-medium">
          Equipment Involved{" "}
          <span className="text-sm font-light text-gray-700 italic">
            (If there were any)
          </span>
        </label>
        <select
          name="equipment_involved"
          id="equipment_involved"
          value={incidentReport?.equipment_involved || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        >
          {availableEquipment.map((equipment) => {
            return (
              <option key={equipment.value} value={equipment.value}>
                {equipment.label}
              </option>
            );
          })}
        </select>
        <p className="text-xs font-medium text-gray-700">
          Please select the equipment involved
        </p>
      </div>
    </div>
  );
};

const MedicalResponseDescription = () => {
  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setIncidentReport = useStore((state) => state.setIncidentReport);

  return (
    <div className="flex gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="injury_details" className="text-sm font-medium">
          Injury Details (if applicable){" "}
        </label>
        <textarea
          id="injury_details"
          name="injury_details"
          placeholder="Describe any injuries sustained"
          value={incidentReport?.injury_details || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-20 w-full rounded-sm bg-gray-50 p-3 text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        ></textarea>
        <p className="text-xs font-medium text-gray-700">
          Provide additional details about the incident
        </p>
      </div>
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="firstName" className="text-sm font-medium">
          Action Taken <span className="font-extrabold text-red-500">*</span>
        </label>
        <textarea
          name="action_taken"
          id="action_taken"
          placeholder="Describe what actions were taken in response to the incident"
          value={incidentReport?.action_taken || ""}
          onChange={(e) => setIncidentReport(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-20 w-full rounded-sm bg-gray-50 p-3 text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        ></textarea>
        <p className="text-xs font-medium text-gray-700">
          Provide additional details about the incident
        </p>
      </div>
    </div>
  );
};

const MedicalResponse = () => {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-a15fg-black w-full p-3 text-white">
        <h1 className="font-semibold">Medical Attention & Response</h1>
        <p className="text-xs">
          Medical attention and response details. Fields marked with (
          <span className="text-red-400"> *</span> ) are required.
        </p>
      </div>
      <MedicalAttentionAndEquipment />
      <MedicalResponseDescription />
    </div>
  );
};

export default MedicalResponse;
