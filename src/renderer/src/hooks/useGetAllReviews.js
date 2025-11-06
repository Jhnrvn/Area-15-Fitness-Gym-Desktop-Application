import { useEffect } from "react";
import URL from "../constant/API_URL.js";

const useGetAllReviews = ({ email, reviewsFetchTrigger, setReviews }) => {
  useEffect(() => {
    const fetchAllReviews = async () => {
      try {
        const res = await fetch(`${URL}api/v1/reviews/`, {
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
        setReviews(data);
      } catch (error) {
        console.log(error);
      }
    };

    if (email) {
      fetchAllReviews();
    }
  }, [email, reviewsFetchTrigger, setReviews]);
};

export default useGetAllReviews;
