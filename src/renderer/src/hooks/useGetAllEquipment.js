import { useEffect } from "react";
import URL from "../constant/API_URL";

const useGetAllEquipment = ({
  email,
  equipmentFetchTrigger,
  setEquipmentList,
  searchEquipment = "",
}) => {
  useEffect(() => {
    const fetchAllEquipment = async () => {
      try {
        const res = await fetch(
          `${URL}api/v1/equipment?search=${searchEquipment}`,
          {
            method: "GET",
            headers: {
              authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
          },
        );

        const message = await res.json();
        if (!res.ok) {
          throw new Error(message.message);
        }
        setEquipmentList(message.equipment);
      } catch (error) {
        console.log(error);
      }
    };

    if (email) {
      fetchAllEquipment();
    }
  }, [email, equipmentFetchTrigger, setEquipmentList, searchEquipment]);
};

export default useGetAllEquipment;
