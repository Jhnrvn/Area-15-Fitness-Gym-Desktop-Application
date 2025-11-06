// react hooks
import { useState, useEffect } from "react";
// components
import ProgressBar from "../incident_report/ProgressBar";
import IncidentDetails from "./IncidentDetails";
import PeopleInvolved from "./PeopleInvolved";
import MedicalResponse from "./MedicalResponse";
import CreateReportButtons from "./CreateReportButtons";
// react icons
import { IoDocumentTextSharp } from "react-icons/io5";

const CreateReportHeader = () => {
  return (
    <div className="text-a15fg-black flex items-center">
      <div className="flex items-center justify-center pr-3">
        <IoDocumentTextSharp className="size-7 text-red-600" />
      </div>
      <div className="flex flex-col justify-center">
        <h2 className="font-medium">Create Incident Report</h2>
        <p className="text-xs text-gray-600">
          Fill out the details below to file a new incident report
        </p>
      </div>
    </div>
  );
};

// contains the form components to be rendered
const FormComponentContainer = ({ page }) => {
  if (page === 1) return <IncidentDetails />;
  if (page === 2) return <PeopleInvolved />;
  if (page === 3) return <MedicalResponse />;
};

const CreateReport = () => {
  // page and progress state
  const [page, setPage] = useState(1);
  const [progress, setProgress] = useState(0);

  // progress bar percentage
  useEffect(() => {
    const totalPage = 3;
    setProgress((page / totalPage) * 100);
  }, [page]);

  return (
    <>
      <ProgressBar progress={progress} page={page} />
      <section className="flex h-full min-h-150 w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
        <div className="flex flex-col gap-3 p-3">
          <CreateReportHeader />
          <form action="" className="flex flex-col gap-5">
            <FormComponentContainer page={page} />
            <CreateReportButtons setPage={setPage} page={page} />
          </form>
        </div>
      </section>
    </>
  );
};

export default CreateReport;
