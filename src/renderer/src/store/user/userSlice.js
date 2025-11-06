// utility helper
import { compareInfo } from "../../utils/update_admin_Info_helpers";

const userSlice = (set, get) => {
  const userInfo = {
    user: null,
    setUser: (res) => {
      set((state) => ({
        user: {
          ...state.user,
          ...res,
        },
      }));
    },
    resetUser: () => {
      set(() => ({ user: null }));
    },
  };

  const formUpdateAdminInfo = {
    updateBtnStatus: true,
    setUpdateBtnStatus: (param) => {
      set(() => ({
        updateBtnStatus: param,
      }));
    },
    newUserInfo: null,
    storeUserInfo: () => {
      const { name, email } = get().user;
      const { firstName, lastName } = name;
      set(() => ({ newUserInfo: { firstName, lastName, email } }));
    },
    setNewUserInfo: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        newUserInfo: {
          ...state.newUserInfo,
          [name]: value,
        },
      }));

      const isSame = compareInfo(get().newUserInfo, get().user);
      // @setUpdateBtnStatus - enable or disable the update button
      if (isSame) {
        return get().setUpdateBtnStatus(false);
      } else {
        return get().setUpdateBtnStatus(true);
      }
    },
    resetNewUserInfo: () => {
      set(() => ({ newUserInfo: null }));
    },
  };

  const updateAdminProfile = {
    adminProfile: null,
    getAdminProfile: () => {
      set(() => ({
        adminProfile: get().user.profile_picture,
      }));
    },
    setAdminProfile: (img) => {
      set(() => ({
        adminProfile: img,
      }));
    },
    resetAdminProfile: () => {
      set(() => ({
        adminProfile: null,
      }));
    },
  };

  const editAdminInfo = {
    editInfoStatus: false,
    setEditInfoStatus: () => {
      set((state) => ({
        editInfoStatus: !state.editInfoStatus,
      }));

      if (!get().editInfoStatus) {
        get().storeUserInfo();
        get().setUpdateBtnStatus(true);
      }
    },
  };

  const updateInfoTrigger = {
    adminUpdateInfoTrigger: false,
    setAdminUpdateInfoTrigger: () => {
      set((state) => ({
        adminUpdateInfoTrigger: !state.adminUpdateInfoTrigger,
      }));
    },
  };

  const showModal = {
    modal: null,
    modalAction: null,
    setModal: (res) => set(() => ({ modal: res })),
    setModalAction: (fn) => set(() => ({ modalAction: fn })),
    hideModal: () => set(() => ({ modal: null, modalAction: null })),
  };

  const confirm = {
    confirmModal: null,
    setConfirmModal: (message) => {
      set(() => ({
        confirmModal: message,
      }));
    },
    closeConfirmModal: () => {
      set(() => ({
        confirmModal: null,
      }));
    },
  };

  const backdrop = {
    showBackdrop: false,
    setShowBackdrop: () => {
      set(() => ({
        showBackdrop: true,
      }));
    },
    hideBackdrop: () => {
      set(() => ({
        showBackdrop: false,
      }));
    },
  };

  const changePassword = {
    changePasswordForm: {
      current_password: "",
      new_password: "",
      confirm_password: "",
    },
    setChangePasswordForm: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        changePasswordForm: {
          ...state.changePasswordForm,
          [name]: value.trim().toLowerCase(),
        },
      }));
      console.log(get().changePasswordForm);
    },
    clearChangePasswordForm: () => {
      set(() => ({
        changePasswordForm: {
          current_password: "",
          new_password: "",
          confirm_password: "",
        },
      }));
    },
  };

  const refresh = {
    refreshTrigger: false,
    setRefreshTrigger: () => {
      set((state) => ({
        refreshTrigger: !state.refreshTrigger,
      }));
    },
  };

  return {
    ...userInfo,
    ...formUpdateAdminInfo,
    ...editAdminInfo,
    ...updateAdminProfile,
    ...changePassword,
    ...updateInfoTrigger,
    ...showModal,
    ...confirm,
    ...refresh,
    ...backdrop,
  };
};

export default userSlice;
