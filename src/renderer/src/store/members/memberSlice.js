// helper
import { compareDetails } from "../../utils/member_info_helpers";

const memberSlice = (set, get) => {
  /**
   * @function members - responsible for getting and setting the members list
   * @type {{
   * membersList: [];
   * setMembersList: (data: any) => void;
   * clearMembersList: () => void;
   * page: number;
   * incrementPage: () => void;
   * decrementPage: () => void;
   * resetPage: () => void;
   * search: string;
   * setSearch: (search: string) => void;
   * }}
   */
  const members = {
    membersList: null,
    setMembersList: (data) => {
      get().clearMembersList();
      set((state) => ({
        membersList: {
          ...state.membersList,
          ...data,
        },
      }));
    },
    clearMembersList: () => {
      set(() => ({
        membersList: null,
      }));
    },
    memberListPage: 1,
    incrementMemberListPage: () =>
      set((state) => ({ memberListPage: state.memberListPage + 1 })),
    decrementMemberListPage: () =>
      set((state) => ({ memberListPage: state.memberListPage - 1 })),
    resetMembersList: () => set(() => ({ memberListPage: 1 })),
    searchMember: "",
    setSearchMember: (search) => {
      set(() => ({
        searchMember: search,
      }));
    },
  };

  const attendance = {
    todaysAttendance: null,
    setTodaysAttendance: (data) => {
      set(() => ({
        todaysAttendance: data,
      }));
    },
    attendanceDate: new Date(),
    setAttendanceDate: (date) => {
      set(() => ({
        attendanceDate: date,
      }));
    },
    attendanceStatus: "",
    setAttendanceStatus: (e) => {
      set(() => ({
        attendanceStatus: e.target.value,
      }));
    },
  };

  /**
   * @function addMember - function for adding a new member
   * @type {{
   * 1. newMember: {};
   * 2. setNewMember: (e: any) => void;
   * 3. clearNewMember: () => void;
   * }}
   */
  const addMember = {
    // holds the new member details
    newMember: {
      firstName: "",
      lastName: "",
      age: 0,
      email: "",
      gender: "",
      member_type: "",
      plan: "",
      discount_rate: "",
    },

    // sets the new member details
    setNewMember: (e) => {
      const { name, value } = e.target;

      set((state) => ({
        newMember: {
          ...state.newMember,
          [name]: value,
        },
      }));
    },

    // clears the new member details
    clearNewMember: () => {
      set(() => ({
        newMember: {
          firstName: "",
          lastName: "",
          age: 0,
          email: "",
          gender: "",
          member_type: "",
          plan: "",
          discount_rate: "",
        },
      }));
    },
  };

  /**
   * Description placeholder
   *
   * @type {{
   * updateMemberDetailsBtnStatus: boolean;
   * setUpdateMemberDetailsBtnStatus: (bool: any) => void;
   * showMemberInfo: any; setShowMemberInfo: (info: any) => void;
   * displayUpdatedMemberInfo: (id: any) => void; ... 11 more ...;
   * resetEditDetails: () => void; }}
   */
  const viewMember = {
    updateMemberDetailsBtnStatus: true,
    setUpdateMemberDetailsBtnStatus: (bool) => {
      set(() => ({
        updateMemberDetailsBtnStatus: bool,
      }));
    },

    /*
    @state
      1. showMemberInfo - store the member details that can be updated in details section when viewing member details
        @actions:
          i. setShowMemberInfo(info) - set the update member details button state
            @params { info : object } - new member details
          ii. clearShowMemberInfo() - clear the show member info state    
    */
    showMemberInfo: null,
    setShowMemberInfo: (info) => {
      set((state) => ({
        showMemberInfo: {
          ...state.showMemberInfo,
          ...info,
        },
      }));
      // runs the function to get the specific fields of the member to be displayed in details section
      get().getMembershipInfo();
      get().getDetailsInfo();
    },
    displayUpdatedMemberInfo: (id) => {
      const info = get().membersList.data.find((member) => {
        if (member._id === id) return member;
      });
      get().setShowMemberInfo(info);
    },
    clearShowMemberInfo: () => {
      set(() => ({
        showMemberInfo: null,
      }));

      // reset the details section
      get().resetMembershipInfo();
      get().resetDetailsInfo();
      get().resetEditDetails();
    },
    // todo: add for attendance and membership plan
    //  [ ] document how this functions works

    membershipInfo: null,
    getMembershipInfo: () => {
      const info = get().showMemberInfo;
      const planInfo = {
        transaction: info?.currentPlan?.transaction,
        id: info?._id,
        plan: info?.currentPlan?.plan?._id,
        discount_rate: info?.currentPlan?.discount_rate,
      };

      set((state) => ({
        membershipInfo: {
          ...state.membershipInfo,
          ...planInfo,
        },
      }));
    },

    setMembershipInfo: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        membershipInfo: {
          ...state.membershipInfo,
          [name]: value,
        },
      }));
    },

    resetMembershipInfo: () => {
      set(() => ({
        membershipInfo: null,
      }));
    },

    /*
    @state
      1. detailsInfo  - store the member details that can be updated in details section when viewing member details
        @actions:
          i. getDetailsInfo() - get the specific fields of the member to be displayed in details section
          ii. setDetailsInfo(e) - set specific field to be updated
            @params { e : event } - new member details
          iii. resetDetailsInfo() - clear the details info state  
    */
    detailsInfo: null,
    getDetailsInfo: () => {
      const info = get().showMemberInfo;
      const memberDetails = {
        id: info?._id,
        firstName: info?.firstName,
        lastName: info?.lastName,
        age: info?.age,
        email: info?.email,
        gender: info?.gender,
        member_type: info?.member_type,
      };
      set((state) => ({
        detailsInfo: {
          ...state.detailsInfo,
          ...memberDetails,
        },
      }));
    },
    setDetailsInfo: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        detailsInfo: {
          ...state.detailsInfo,
          [name]: value,
        },
      }));

      // checks if any change was made
      if (compareDetails(get().detailsInfo, get().showMemberInfo)) {
        get().setUpdateMemberDetailsBtnStatus(false);
      } else {
        get().setUpdateMemberDetailsBtnStatus(true);
      }
    },
    resetDetailsInfo: () => {
      set(() => ({
        detailsInfo: null,
      }));
    },
    /*
    @state
      1. editDetails - state for edit button, to enable or disable the edit mode
        @actions:
          i.  setEditDetails() - flip the state from false to true and vice versa
          ii. resetEditDetails() - set the state to false
    */
    editDetails: false,
    setEditDetails: () => {
      set((state) => ({
        editDetails: !state.editDetails,
      }));

      // reset to displayed information to default information if not in edit mode
      if (!get().editDetails) {
        get().getDetailsInfo();
        get().setUpdateMemberDetailsBtnStatus(true);
      }
    },
    resetEditDetails: () => {
      set(() => ({
        editDetails: false,
      }));
    },
  };

  /**
   * @description paymentConfirmation - show payment confirmation modal
   * @type {{
   * showPaymentConfirmationModal: any;
   * setPaymentConfirmationModal: (info: any) => void;
   * resetPaymentConfirmationModal: () => void;
   * }}
   */
  const paymentConfirmation = {
    showPaymentConfirmationModal: null,
    setPaymentConfirmationModal: (info) => {
      set((state) => ({
        showPaymentConfirmationModal: {
          ...state.showPaymentConfirmationModal,
          ...info,
        },
      }));
    },
    resetPaymentConfirmationModal: () => {
      set(() => ({
        showPaymentConfirmationModal: null,
      }));
    },
  };

  /**
   * state and functions for triggering a re-fetch of members list and loading state
   *
   * @type {{
   * fetchMembersTrigger: boolean;
   * setFetchMembersTrigger: () => void;
   * loadingMembers: boolean;
   * setLoadingMembers: (bool: any) => void;
   * }}
   */
  const membersFetchTrigger = {
    fetchMembersTrigger: false,
    setFetchMembersTrigger: () => {
      set((state) => ({
        fetchMembersTrigger: !state.fetchMembersTrigger,
      }));
    },
    loadingMembers: false,
    setLoadingMembers: (bool) => {
      set(() => ({
        loadingMembers: bool,
      }));
    },
  };

  const refresh = {
    refreshMembers: false,
    setRefreshMembers: () => {
      set((state) => ({
        refreshMembers: !state.refreshMembers,
      }));
    },
  };

  return {
    ...members,
    ...attendance,
    ...addMember,
    ...viewMember,
    ...paymentConfirmation,
    ...membersFetchTrigger,
    ...refresh,
  };
};

export default memberSlice;
