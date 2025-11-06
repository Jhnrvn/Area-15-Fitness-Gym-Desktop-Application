import { useEffect } from "react";
import URL from "../constant/API_URL";

const useGetAnalytics = ({
  email,
  fetchMembersTrigger,
  membershipsFetchTrigger,
  productFetchTrigger,
  setActivePlans,
  setMembershipTrends,
  setMonthlyRevenue,
  setProductSales,
  setDailyRevenue,
  selectedYear,
  monthlyRevenueYear,
  productSalesDate = "",
  dailyRevenueDate,
}) => {
  useEffect(() => {
    async function fetchAllData() {
      try {
        const token = localStorage.getItem("token");

        // Prepare all API calls
        const requests = [
          fetch(`${URL}api/v1/analytics/active-plans/`, {
            method: "GET",
            headers: {
              authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }),
          fetch(
            `${URL}api/v1/analytics/membership-trends?year=${selectedYear}`,
            {
              method: "GET",
              headers: {
                authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            },
          ),
          fetch(
            `${URL}api/v1/analytics/monthly-revenue?year=${monthlyRevenueYear}`,
            {
              method: "GET",
              headers: {
                authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            },
          ),
          fetch(
            `${URL}api/v1/analytics/product-sales?date=${productSalesDate}`,
            {
              method: "GET",
              headers: {
                authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            },
          ),
          fetch(
            `${URL}api/v1/analytics/daily-revenue?date=${dailyRevenueDate}`,
            {
              method: "GET",
              headers: {
                authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            },
          ),
        ];

        // Run all requests simultaneously
        const responses = await Promise.all(requests);
        console.log(monthlyRevenueYear);
        // Check for errors in any response
        const invalidResponse = responses.find((res) => !res.ok);
        if (invalidResponse) {
          const message = await invalidResponse.json();
          throw new Error(message.message || "Failed to fetch some data");
        }

        // Parse all JSON results
        const [
          activePlansData,
          membershipTrends,
          monthlyRevenue,
          productSales,
          dailyRevenue,
        ] = await Promise.all(responses.map((res) => res.json()));

        // Update state
        setActivePlans?.(activePlansData);
        setMembershipTrends?.(membershipTrends);
        setMonthlyRevenue?.(monthlyRevenue);
        setProductSales?.(productSales);
        setDailyRevenue?.(dailyRevenue);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    // Only fetch if staff email is available
    if (email) {
      fetchAllData();
    }
  }, [
    email,
    fetchMembersTrigger,
    membershipsFetchTrigger,
    productFetchTrigger,
    selectedYear,
    monthlyRevenueYear,
    productSalesDate,
    dailyRevenueDate,
  ]);

  return;
};

export default useGetAnalytics;
