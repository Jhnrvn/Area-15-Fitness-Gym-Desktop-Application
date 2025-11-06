import { useEffect } from "react";
import URL from "../constant/API_URL";

const useGetBlockedStaff = ({
  email,
  blockedFetchTrigger,
  setBlockedStaffList,
}) => {
  useEffect(() => {
    async function fetchStaff() {
      try {
        const res = await fetch(`${URL}api/v1/staff/blocked`, {
          method: "GET",
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          const message = await res.json();
          throw new Error(message.message);
        }

        const staff = await res.json();
        setBlockedStaffList(staff);
      } catch (error) {
        console.log(error);
      }
    }

    if (email) {
      fetchStaff();
    }
  }, [email, blockedFetchTrigger, setBlockedStaffList]);

  return;
};

export default useGetBlockedStaff;
