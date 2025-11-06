import { useEffect } from "react";

import useStore from "../store/global";
import useAuthentication from "../hooks/useAuthenticate";
import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";

const ProtectedLayout = ({ children }) => {
  const adminUpdateInfoTrigger = useStore(
    (state) => state.adminUpdateInfoTrigger,
  );
  const { loading, error, message, user } = useAuthentication({
    adminUpdateInfoTrigger,
  });
  const setUser = useStore((state) => state.setUser);
  const storeUserInfo = useStore((state) => state.storeUserInfo);


  useEffect(() => {
    if (user) {
      setUser(user);
      storeUserInfo();
    }
  }, [user]);

  if (loading) return <LoadingPage />;
  if (error) return <ErrorPage message={message} />;

  return children;
};

export default ProtectedLayout;
