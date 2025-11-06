const notificationSlice = (set, get) => {
  const notifications = {
    notifications: [],
    setNotifications: (data) => {
      set(() => ({
        notifications: data,
      }));
    },
    resetNotifications: () => {
      set(() => ({
        notifications: [],
      }));
    },
  };

  const readNotification = {
    readNotification: null,
    setReadNotification: (data) => {
      set(() => ({
        readNotification: data,
      }));
    },
    resetReadNotification: () => {
      set(() => ({
        readNotification: null,
      }));
    },
  };

  const fetchTrigger = {
    notificationsFetchTrigger: false,
    setNotificationsFetchTrigger: () => {
      set((state) => ({
        notificationsFetchTrigger: !state.notificationsFetchTrigger,
      }));
    },
  };

  return {
    ...notifications,
    ...readNotification,
    ...fetchTrigger,
  };
};

export default notificationSlice;
