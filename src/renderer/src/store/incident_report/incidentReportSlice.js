const incidentReportSlice = (set, get) => {
  /**
   * state and setter function to store the incident report data. handles the user input in creating incident report
   *
   * @type {{
   * incidentReportLists: {};
   * setIncidentReportLists: (data: any) => void;
   * incidentReport: any;
   * setIncidentReport: (e: any) => void;
   * resetForm: () => void;
   * }}
   */
  const incidentReports = {
    incidentReportLists: null,
    setIncidentReportLists: (data) => {
      set(() => ({
        incidentReportLists: data,
      }));
    },
    incidentListsPage: 1,
    incrementIncidentListsPage: () =>
      set((state) => ({
        incidentListsPage: state.incidentListsPage + 1,
      })),
    decrementIncidentListsPage: () =>
      set((state) => ({
        incidentListsPage: state.incidentListsPage - 1,
      })),
    resetIncidentListsPage: () => set(() => ({ incidentListsPage: 1 })),
    searchIncidentLists: "",
    setSearchIncidentLists: (search) => {
      set(() => ({
        searchIncidentLists: search,
      }));
    },
  };

  const createIncidentReport = {
    incidentReport: null,
    setIncidentReport: (e) => {
      const { name, value, checked, type } = e.target;
      set((state) => ({
        incidentReport: {
          ...state.incidentReport,
          [name]: type === "checkbox" ? checked : value,
        },
      }));
    },
    resetForm: () => {
      set(() => ({
        incidentReport: null,
      }));
    },
  };

  /**
   * state and setter function to show the report agreement modal
   *
   * @type {{
   * showReportAgreement: boolean;
   * setShowReportAgreement: () => void;
   * }}
   */
  const reportAgreement = {
    showReportAgreement: false,
    setShowReportAgreement: () => {
      set((state) => ({
        showReportAgreement: !state.showReportAgreement,
      }));
    },
  };

  /**
   * state and setter function to store the incident report data to be viewed
   *
   * @type {{
   * incidentReportInfo: any;
   * setIncidentReportInfo: (data: any) => void;
   * clearIncidentReportInfo: () => void;
   * }}
   */
  const viewIncidentReport = {
    incidentReportInfo: null,
    setIncidentReportInfo: (data) => {
      set(() => ({
        incidentReportInfo: data,
      }));
    },
    clearIncidentReportInfo: () => {
      set(() => ({
        incidentReportInfo: null,
      }));
    },
  };

  /**
   * state and setter function to trigger the incident report fetch
   *
   * @type {{
   * incidentReportFetchTrigger: boolean;
   * setIncidentReportFetchTrigger: () => void; }}
   */
  const incidentReportFetchTrigger = {
    incidentReportFetchTrigger: false,
    setIncidentReportFetchTrigger: () => {
      set((state) => ({
        incidentReportFetchTrigger: !state.incidentReportFetchTrigger,
      }));
    },
  };
  return {
    ...incidentReports,
    ...createIncidentReport,
    ...reportAgreement,
    ...viewIncidentReport,
    ...incidentReportFetchTrigger,
  };
};

export default incidentReportSlice;
