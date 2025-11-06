import { useEffect } from "react";
import URL from "../constant/API_URL.js";

const useGetAllNotification = ({
  email,
  productFetchTrigger,
  notificationFetchTrigger,
  setNotifications,
}) => {
  useEffect(() => {
    const fetchAllNotifications = async () => {
      try {
        const res = await fetch(`${URL}api/v1/notifications`, {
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
        setNotifications(data);
      } catch (error) {
        console.log(error);
      }
    };

    if (email) {
      fetchAllNotifications();
    }
  }, [email, productFetchTrigger, notificationFetchTrigger]);
};

export default useGetAllNotification;
