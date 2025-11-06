import { useEffect } from "react";
import URL from "../constant/API_URL";

const useGetTodaysAttendance = ({
  email,
  fetchMembersTrigger,
  setTodaysAttendance,
  attendanceDate = "",
}) => {
  useEffect(() => {
    async function fetchStaff() {
      try {
        const res = await fetch(
          `${URL}api/members/today?date=${attendanceDate}`,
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

        const staff = await res.json();
        setTodaysAttendance(staff);
      } catch (error) {
        console.log(error);
      }
    }

    if (email) {
      fetchStaff();
    }
  }, [email, fetchMembersTrigger, setTodaysAttendance, attendanceDate]);

  return;
};

export default useGetTodaysAttendance;
