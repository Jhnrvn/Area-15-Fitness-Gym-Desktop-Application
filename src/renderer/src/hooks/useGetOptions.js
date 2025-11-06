import { useEffect } from "react";
import URL from "../constant/API_URL.js";

/**
 * hook to get options for buying products
 *
 * @param {{ email: any; setOptions: any; }} param0
 * @param {*} param0.email
 * @param {*} param0.setOptions
 */
const useGetOptions = ({ email, setBuyerOptions, fetchMembersTrigger }) => {
  useEffect(() => {
    const getOptions = async () => {
      try {
        const res = await fetch(`${URL}api/v1/products/members`, {
          method: "GET",
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          credentials: "include",
        });

        if (!res.ok) {
          const message = await res.json();
          throw new Error(message.message);
        }

        const options = await res.json();
        setBuyerOptions(options);
      } catch (error) {
        console.log(error);
      }
    };

    if (email) {
      getOptions();
    }
  }, [email, setBuyerOptions, fetchMembersTrigger]);
};

export default useGetOptions;
