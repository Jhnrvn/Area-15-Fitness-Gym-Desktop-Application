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
      <div className="flex gap-3">
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="firstName" className="text-sm font-medium">
            Reporter Name <span className="font-extrabold text-red-500">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="e.g. Juan Dela Cruz"
            className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-300 focus:outline-gray-300"
          />
          <p className="text-xs font-medium text-gray-700">
            Please provide your full name fo the reporter.
          </p>
        </div>
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="firstName" className="text-sm font-medium">
            Report Date and Time
            <span className="font-extrabold text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            id="firstName"
            name="firstName"
            placeholder="e.g. Juan"
            className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-300 focus:outline-gray-300"
          />
          <p className="text-xs font-medium text-gray-700">
            Please input the date and time of the incident
          </p>
        </div>
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="firstName" className="text-sm font-medium">
            First Name <span className="font-extrabold text-red-500">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="e.g. Juan"
            className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-300 focus:outline-gray-300"
          />
          <p className="text-xs font-medium text-gray-700">
            Please provide your first name
          </p>
        </div>
      </div>
    </div>
  );
};

const CreateReportForm = () => {
  return (
    <form>
      <ReportInformation />
    </form>
  );
};

export default CreateReportForm;
