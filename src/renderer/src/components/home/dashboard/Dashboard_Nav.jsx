// react router
import { NavLink } from "react-router";
// store
import useStore from "../../../store/global";
// components
import PageHeader from "../../ui/PageHeader";
// styles
import styles from "../../../assets/styles/popup.module.css";

const NavigationComp = () => {
  // state from store
  const user = useStore((state) => state.user);

  return (
    <nav className="w-full">
      <ul className="flex w-full gap-3">
        <NavLink
          to="/dashboard/analytics-report"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>Analytics</li>
        </NavLink>
        {user.role === "Admin" ? (
          <NavLink
            to="/dashboard/sales-report"
            className={({ isActive }) => {
              return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
            }}
          >
            <li>Sales Report</li>
          </NavLink>
        ) : null}
      </ul>
    </nav>
  );
};

const Dashboard_Nav = () => {
  return (
    <div className="flex w-90 flex-col gap-3">
      <PageHeader header="Dashboard" subheader={"Overview"} />
      <NavigationComp />
    </div>
  );
};

export default Dashboard_Nav;
