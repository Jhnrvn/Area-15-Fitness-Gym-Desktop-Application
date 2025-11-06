const staffSlice = (set, get) => {
  /**
   * Stores the list of staff
   *
   * @type {{
   * staffList: {};
   * setStaffList: (staff: any) => any;
   * }}
   */
  const staff = {
    staffList: [],
    setStaffList: (staff) => set(() => ({ staffList: staff })),
  };

  const blockedStaff = {
    blockedStaffList: [],
    setBlockedStaffList: (staff) => set(() => ({ blockedStaffList: staff })),
  };

  const staffPermission = {
    permission: null,
    setStaff_id: (id) => {
      set((state) => ({
        permission: {
          ...state.permission,
          ...id,
          isAgree: false,
        },
      }));
    },
    setPermission: (e) => {
      const { checked } = e.target;
      set((state) => ({
        permission: {
          ...state.permission,
          isAgree: checked,
        },
      }));
    },
    closePermission: () => {
      set(() => ({ permission: null }));
    },
  };

  /**
   * state to trigger staff fetch
   *
   * @type {{
   * fetchStaffTrigger: boolean;
   * setFetchStaffTrigger: () => void;
   *  }}
   */
  const staffFetchTrigger = {
    fetchStaffTrigger: false,
    setFetchStaffTrigger: () => {
      set((state) => ({
        fetchStaffTrigger: !state.fetchStaffTrigger,
      }));
    },
  };

  const blockedStaffFetchTrigger = {
    blockedFetchTrigger: false,
    setBlockedFetchTrigger: () => {
      set((state) => ({
        blockedFetchTrigger: !state.blockedFetchTrigger,
      }));
    },
  };

  return {
    ...staff,
    ...blockedStaff,
    ...staffPermission,
    ...staffFetchTrigger,
    ...blockedStaffFetchTrigger,
  };
};

export default staffSlice;
