const membershipPlanSlice = (set, get) => {
  const membershipPlans = {
    memberships: [],
    setMemberships: (data) => {
      set(() => ({
        memberships: data,
      }));
    },
    clearMemberships: () => {
      set(() => ({
        memberships: [],
      }));
    },
  };

  const archivingPlans = {
    archivedMemberships: [],
    setArchivedMemberships: (data) => {
      set(() => ({
        archivedMemberships: data,
      }));
    },
    clearArchivedMemberships: () => {
      set(() => ({
        archivedMemberships: [],
      }));
    },
    showArchivedPlans: false,
    setShowArchivedPlans: (value) => {
      set(() => ({
        showArchivedPlans: value,
      }));
    },
  };

  const membershipForm = {
    membershipPlan: {
      plan_name: "",
      plan_price: 0,
      plan_duration: "",
      plan_features: [],
      plan_description: "",
    },
    setMembershipPlan: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        membershipPlan: {
          ...state.membershipPlan,
          [name]: value,
        },
      }));
    },

    setPlanFeatures: (e) => {
      const { checked, value, id } = e.target;
      const featArr = get().membershipPlan.plan_features;

      if (checked) {
        const filteredArr = featArr.filter((feat) => {
          return feat.id !== id;
        });

        const newArr = [...filteredArr, { id: id, value: value }];

        set((state) => ({
          membershipPlan: {
            ...state.membershipPlan,
            plan_features: newArr,
          },
        }));
      } else {
        const newArr = featArr.filter((feat) => {
          return feat.id !== id;
        });

        set((state) => ({
          membershipPlan: {
            ...state.membershipPlan,
            plan_features: newArr,
          },
        }));
      }
    },

    clearMembershipPlan: () => {
      set((state) => ({
        membershipPlan: {
          ...state.membershipPlan,
          plan_name: "",
          plan_price: 0,
          plan_duration: "",
          plan_features: [],
          plan_description: "",
        },
      }));
    },
  };

  const editMembershipPlan = {
    showEditPlan: false,

    setShowEditPlanForm: (value, plan) => {
      set(() => ({
        showEditPlan: value,
      }));
      get().getPlanInfoToEdit(plan);
    },

    editPlanForm: null,

    // function to get the plan info to be edited
    getPlanInfoToEdit: (plan) => {
      if (!plan) return;
      const { _id, plan_name, plan_price, plan_duration, plan_description } =
        plan;
      set(() => ({
        editPlanForm: {
          _id: _id,
          plan_name: plan_name,
          plan_price: plan_price,
          plan_duration: plan_duration,
          plan_description: plan_description,
          plan_features: [],
        },
      }));
    },

    setEditPlanForm: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        editPlanForm: {
          ...state.editPlanForm,
          [name]: value,
        },
      }));
    },

    setEditPlanFeatures: (e) => {
      const { checked, value, id } = e.target;
      const featArr = get().editPlanForm.plan_features;

      if (checked) {
        const filteredArr = featArr.filter((feat) => {
          return feat.id !== id;
        });

        const newArr = [...filteredArr, { id, value }];

        set((state) => ({
          editPlanForm: {
            ...state.editPlanForm,
            plan_features: newArr,
          },
        }));
      } else {
        const newArr = featArr.filter((feat) => {
          return feat.id !== id;
        });

        set((state) => ({
          editPlanForm: {
            ...state.editPlanForm,
            plan_features: newArr,
          },
        }));
      }
    },

    clearEditPlanForm: () => {
      get().setShowEditPlanForm(false);
      set(() => ({
        editPlanForm: null,
      }));
    },
  };

  // use to trigger fetching of membership plans
  const membershipFetchTrigger = {
    membershipsFetchTrigger: false,
    setMembershipsFetchTrigger: () => {
      set((state) => ({
        membershipsFetchTrigger: !state.membershipsFetchTrigger,
      }));
    },
  };

  return {
    ...membershipPlans,
    ...archivingPlans,
    ...membershipForm,
    ...editMembershipPlan,
    ...membershipFetchTrigger,
  };
};

export default membershipPlanSlice;
