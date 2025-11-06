import useStore from "../store/global";
import useAuthentication from "../hooks/useAuthenticate";
import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";

const ErrorLayout = () => {

  const { loading, error, message } = useAuthentication();
  const setUser = useStore((state) => state.setUser);
  if (loading) return <LoadingPage />;
  if (error) return <ErrorPage message={message} />;
  setUser(null);

  return null;
};

export default ErrorLayout;
