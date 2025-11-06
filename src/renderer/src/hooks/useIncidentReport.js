import { useEffect } from "react";
import URL from "../constant/API_URL";

const useIncidentReport = ({
  email,
  incidentReportFetchTrigger,
  setIncidentReportLists,
  incidentListsPage = 1,
  searchIncidentLists = "",
}) => {
  useEffect(() => {
    async function fetchIncidentReport() {
      try {
        const res = await fetch(
          `${URL}api/v1/incident-report?search=${searchIncidentLists}&page=${incidentListsPage}&limit=9`,
          {
            method: "GET",
            headers: {
              authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
          },
        );
        if (!res.ok) {
          const message = await res.json();
          throw new Error(message.message);
        }

        const incidentReport = await res.json();
        setIncidentReportLists(incidentReport);
      } catch (error) {
        console.log(error);
      }
    }

    if (email) {
      fetchIncidentReport();
    }
  }, [
    email,
    incidentReportFetchTrigger,
    setIncidentReportLists,
    incidentListsPage,
    searchIncidentLists,
  ]);
};

export default useIncidentReport;
