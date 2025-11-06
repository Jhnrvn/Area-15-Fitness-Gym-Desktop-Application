import { useEffect } from "react";
import URL from "../constant/API_URL.js";

const useGetAllProducts = ({
  email,
  productFetchTrigger,
  setProductsList,
  searchProduct = "",
}) => {
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await fetch(
          `${URL}api/v1/products?search=${searchProduct}`,
          {
            method: "GET",
            headers: {
              authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
          },
        );

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message);
        }
        setProductsList(data);
      } catch (error) {
        console.log(error);
      }
    };

    if (email) {
      fetchAllProducts();
    }
  }, [email, productFetchTrigger, searchProduct]);
};

export default useGetAllProducts;
