const logSlice = (set, get) => {
  const logs = {
    auditLogs: null,
    setAuditLogs: (data) => {
      set(() => ({
        auditLogs: data,
      }));
    },
  };

  const filters = {
    logsFilter: {
      user: "",
      date: "",
    },

    setLogsFilter: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        logsFilter: {
          ...state.logsFilter,
          [name]: value,
        },
      }));
    },
  };

  const fetchTrigger = {
    logsFetchTrigger: false,
    setLogsFetchTrigger: () => {
      set((state) => ({
        logsFetchTrigger: !state.logsFetchTrigger,
      }));
    },
  };

  return {
    ...logs,
    ...filters,
    ...fetchTrigger,
  };
};

export default logSlice;
