import { useEffect } from "react";
import URL from "../constant/API_URL.js";

const useGetAllOrders = ({ email, productFetchTrigger, setOrders }) => {
  useEffect(() => {
    const fetchAllOrders = async () => {
      try {
        const res = await fetch(`${URL}api/v1/products/all-orders`, {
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
        setOrders(data);
      } catch (error) {
        console.log(error);
      }
    };

    if (email) {
      fetchAllOrders();
    }
  }, [email, productFetchTrigger]);
};

export default useGetAllOrders;
