import { useState, useEffect } from "react";

const ProgressBar = ({ progress, page }) => {
  const [pageTitle, setPageTitle] = useState("Incident Report");

  useEffect(() => {
    if (page === 1) setPageTitle("Incident Details");
    if (page === 2) setPageTitle("People Involved");
    if (page === 3) setPageTitle("Medical Attention & Response");
  }, [page]);

  return (
    <div className="flex flex-col gap-3 rounded-md border border-neutral-300 bg-white p-5 shadow-sm">
      <div className="flex justify-between">
        <p className="text-sm">Step {page} of 3</p>
        <p>{pageTitle}</p>
      </div>
      <div className="rounded-full bg-gray-200">
        <div
          className="rounded-full bg-green-500 p-1 transition-all duration-300 ease-in-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
