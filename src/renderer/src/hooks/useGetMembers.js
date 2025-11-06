import { useEffect } from "react";
import URL from "../constant/API_URL";

const useGetMembers = ({
  email,
  fetchMembersTrigger,
  setMembersList,
  memberListPage = 1,
  searchMember = "",
  attendanceStatus = "",
  setLoadingMembers,
  refreshMembers,
}) => {
  useEffect(() => {
    async function fetchMembers() {
      try {
        setLoadingMembers(true);

        const res = await fetch(
          `${URL}api/members?search=${searchMember}&status=${attendanceStatus}&page=${memberListPage}&limit=8`,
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

        const members = await res.json();

        setMembersList(members);
      } catch (error) {
        console.log(error);
      } finally {
        setLoadingMembers(false);
      }
    }

    if (email) {
      fetchMembers();
    }
  }, [
    email,
    fetchMembersTrigger,
    setMembersList,
    memberListPage,
    searchMember,
    attendanceStatus,
    setLoadingMembers,
    refreshMembers,
  ]);

  return;
};

export default useGetMembers;
