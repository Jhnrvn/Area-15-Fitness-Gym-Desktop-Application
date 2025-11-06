import { useEffect } from "react";
import URL from "../constant/API_URL";

const useGetMembership = ({
  email,
  membershipsFetchTrigger,
  setMemberships,
  setArchivedMemberships,
}) => {
  useEffect(() => {
    async function fetchMembership() {
      try {
        const token = localStorage.getItem("token");

        const requests = [
          fetch(`${URL}api/v1/membership-plan/`, {
            method: "GET",
            headers: {
              authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }),
          fetch(`${URL}api/v1/membership-plan/archived`, {
            method: "GET",
            headers: {
              authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }),
        ];

        // Run all requests simultaneously
        const responses = await Promise.all(requests);

        // Check for errors in any response
        const invalidResponse = responses.find((res) => !res.ok);
        if (invalidResponse) {
          const message = await invalidResponse.json();
          throw new Error(message.message || "Failed to fetch some data");
        }

        // Parse all JSON results
        const [membership, archivedMembership] = await Promise.all(
          responses.map((res) => res.json()),
        );

        setMemberships(membership);
        setArchivedMemberships(archivedMembership);
      } catch (error) {
        console.log(error);
      }
    }

    if (email) {
      fetchMembership();
    }
  }, [email, membershipsFetchTrigger, setMemberships]);
};

export default useGetMembership;
