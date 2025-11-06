const analyticsSlice = (set, get) => {
  const membershipTrends = {
    membershipTrends: null,
    setMembershipTrends: (data) => {
      set(() => ({
        membershipTrends: data,
      }));
    },
    selectedYear: new Date(),
    setSelectedYear: (year) => {
      set(() => ({
        selectedYear: year,
      }));
    },
  };

  const activePlans = {
    activePlans: null,
    setActivePlans: (data) => {
      set(() => ({
        activePlans: data,
      }));
    },
  };

  const monthlyRevenue = {
    monthlyRevenue: null,
    setMonthlyRevenue: (data) => {
      set(() => ({
        monthlyRevenue: data,
      }));
    },
    monthlyRevenueYear: new Date(),
    setMonthlyRevenueYear: (year) => {
      set(() => ({
        monthlyRevenueYear: year,
      }));
    },
  };

  const dailyRevenue = {
    dailyRevenue: null,
    setDailyRevenue: (data) => {
      set(() => ({
        dailyRevenue: data,
      }));
    },
    dailyRevenueDate: "",
    setDailyRevenueDate: (date) => {
      set(() => ({
        dailyRevenueDate: date,
      }));
    },
  };

  return {
    ...membershipTrends,
    ...activePlans,
    ...monthlyRevenue,
    ...dailyRevenue,
  };
};

export default analyticsSlice;
