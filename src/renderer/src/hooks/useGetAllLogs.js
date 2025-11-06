import { useEffect } from "react";
import URL from "../constant/API_URL.js";

const useGetAllLogs = ({
  email,
  logsFetchTrigger,
  setAuditLogs,
  user = "",
  date = "",
}) => {
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await fetch(`${URL}api/v1/logs?id=${user}&date=${date}`, {
          method: "GET",
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message);
        }
        setAuditLogs(data);
      } catch (error) {
        console.log(error);
      }
    };

    if (email) {
      fetchAllProducts();
    }
  }, [email, logsFetchTrigger, setAuditLogs, user, date]);
};

export default useGetAllLogs;
