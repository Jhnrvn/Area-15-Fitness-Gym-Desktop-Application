import { NavLink } from "react-router";
import PageHeader from "../../ui/PageHeader";
import styles from "../../../assets/styles/popup.module.css";

const NavigationComp = () => {
  return (
    <nav className="w-full">
      <ul className="flex gap-2">
        <NavLink
          to="/members/all-members"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>All Members</li>
        </NavLink>
        <NavLink
          to="/members/add-members"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>Add Members</li>
        </NavLink>
      </ul>
    </nav>
  );
};

const Members_Nav = () => {
  return (
    <div className="flex w-90 flex-col gap-3">
      <PageHeader header={"Manage"} subheader={"Members"} />
      <NavigationComp />
    </div>
  );
};

export default Members_Nav;
