import { useState, useEffect } from "react";
import URL from "../constant/API_URL";

const useAuthentication = ({ adminUpdateInfoTrigger }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [message, setMessage] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function checkAuthentication() {
      try {
        const res = await fetch(`${URL}api/home`, {
          method: "GET",
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          credentials: "include",
        });
        if (!res.ok) {
          const data = await res.json();
          setLoading(false);
          setError(true);
          setMessage(data);
          return;
        }
        const data = await res.json();
        
        setTimeout(() => {
          setLoading(false);
        }, 3000);
        setMessage(data.message);
        setUser(data.user);
      } catch (error) {
        setLoading(false);
        setError(true);
        setMessage({
          header: "Error!",
          message: error.message,
        });
      }
    }
    checkAuthentication();
  }, [adminUpdateInfoTrigger]);
  return { loading, error, message, user };
};

export default useAuthentication;
