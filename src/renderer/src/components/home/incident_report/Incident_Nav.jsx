// react router
import { NavLink } from "react-router";
// components
import PageHeader from "../../ui/PageHeader";
// styles
import styles from "../../../assets/styles/popup.module.css";

const NavigationComp = () => {
  return (
    <nav className="w-full">
      <ul className="flex gap-2">
        <NavLink
          to="/incident-report/view-reports"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>View Reports</li>
        </NavLink>
        <NavLink
          to="/incident-report/create-report"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>Create Report</li>
        </NavLink>
      </ul>
    </nav>
  );
};

const Incident_Nav = () => {
  return (
    <div className="flex w-90 flex-col gap-3">
      <PageHeader header={"Incident"} subheader={"Report"} />
      <NavigationComp />
    </div>
  );
};

export default Incident_Nav;
