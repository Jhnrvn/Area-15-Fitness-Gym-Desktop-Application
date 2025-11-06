import { Outlet } from "react-router";
import ScrollToTop from "../components/home/ScrollToTop";
const RootLayout = () => {
  return (
    <div>
      <ScrollToTop />
      <Outlet />
    </div>
  );
};

export default RootLayout;
