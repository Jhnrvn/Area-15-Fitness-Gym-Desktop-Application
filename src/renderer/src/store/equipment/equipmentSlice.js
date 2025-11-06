const equipmentSlice = (set, get) => {
  /**
   * Stores the list of equipment
   *
   * @type {{
   * equipmentList: {};
   * setEquipmentList: (data: any) => void;
   * clearEquipmentList: () => void;
   * }}
   */
  const gymEquipment = {
    equipmentList: [],
    setEquipmentList: (data) => {
      set(() => ({
        equipmentList: data,
      }));
    },
    clearEquipmentList: () => {
      set(() => ({
        equipmentList: [],
      }));
    },
  };

  /**
   * Stores the gym equipment info for viewing
   *
   * @type {{ equipmentInfo: any;
   * setEquipmentInfo: (data: any) => void;
   * closeEquipmentInfo: () => void;
   * }}
   */
  const viewEquipment = {
    equipmentInfo: null,
    setEquipmentInfo: (data) => {
      set(() => ({
        equipmentInfo: data,
      }));
    },
    closeEquipmentInfo: () => {
      set(() => ({
        equipmentInfo: null,
      }));
      get().clearEditEquipmentForm();
    },
  };

  const editEquipment = {
    editEquipmentForm: null,
    setEditEquipment: (data) => {
      set(() => ({
        editEquipmentForm: data,
      }));
    },
    setEditEquipmentForm: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        editEquipmentForm: {
          ...state.editEquipmentForm,
          [name]: value,
        },
      }));
    },
    setEditEquipmentImage: (image) => {
      set((state) => ({
        editEquipmentForm: {
          ...state.editEquipmentForm,
          equipment_image: image,
        },
      }));
    },
    clearEditEquipmentForm: () => {
      set(() => ({
        editEquipmentForm: null,
      }));
    },
  };

  /**
   * Stores the gym equipment data to be added
   *
   * @type {{
   * gymEquipment: any;
   * setGymEquipment: (e: any) => void; }
   * }
   */
  const addGymEquipment = {
    gymEquipment: null,
    setGymEquipment: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        gymEquipment: {
          ...state.gymEquipment,
          [name]: value,
        },
      }));
    },
    setImage: (image) => {
      set((state) => ({
        gymEquipment: {
          ...state.gymEquipment,
          image_file: image,
        },
      }));
    },

    clearGymEquipment: () => {
      set(() => ({
        gymEquipment: null,
      }));
    },
  };

  const search = {
    searchEquipment: "",
    setSearchEquipment: (search) => {
      set(() => ({
        searchEquipment: search,
      }));
    },
  };

  /**
   * Triggers the fetch of equipment
   *
   * @type {{
   * equipmentFetchTrigger: boolean;
   * setEquipmentFetchTrigger: () => void;
   * }}
   */
  const gymEquipmentFetchTrigger = {
    equipmentFetchTrigger: false,
    setEquipmentFetchTrigger: () => {
      set((state) => ({
        equipmentFetchTrigger: !state.equipmentFetchTrigger,
      }));
    },
  };

  return {
    ...search,
    ...gymEquipment,
    ...viewEquipment,
    ...editEquipment,
    ...addGymEquipment,
    ...gymEquipmentFetchTrigger,
  };
};

export default equipmentSlice;
