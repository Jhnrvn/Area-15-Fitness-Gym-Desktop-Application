// store
import useStore from "../store/global";
// react router
import { Outlet } from "react-router";
// components
import TermsAndConditions from "../components/auth/TermsAndConditions";
const AuthLayout = () => {
  // state from store (auth slice)
  const showTermsAndConditions = useStore(
    (state) => state.showTermsAndConditions,
  );

  return (
    <div>
      {showTermsAndConditions && <TermsAndConditions />}
      <Outlet />
    </div>
  );
};

export default AuthLayout;
