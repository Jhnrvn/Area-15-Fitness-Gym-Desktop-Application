import { NavLink } from "react-router";
import PageHeader from "../../ui/PageHeader";
import styles from "../../../assets/styles/popup.module.css";

const NavigationComp = () => {
  return (
    <nav className="w-full">
      <ul className="flex gap-2">
        <NavLink
          to="/staff/all-staff"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>All Staff</li>
        </NavLink>
        <NavLink
          to="/staff/blocked-staff"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>Blocked Staff</li>
        </NavLink>
      </ul>
    </nav>
  );
};

const Staff_Nav = () => {
  return (
    <div className="flex flex-col gap-3">
      <PageHeader header={"Manage"} subheader={"Gym Staff"} />
      <NavigationComp />
    </div>
  );
};

export default Staff_Nav;
