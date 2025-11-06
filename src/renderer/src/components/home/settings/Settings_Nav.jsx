import { NavLink } from "react-router";
import PageHeader from "../../ui/PageHeader";
import styles from "../../../assets/styles/popup.module.css";

const NavigationComp = () => {
  return (
    <nav className="w-full">
      <ul className="flex w-full gap-3">
        <NavLink
          to="/settings/general"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>General</li>
        </NavLink>
      </ul>
    </nav>
  );
};

const Settings_Nav = () => {
  return (
    <div className="flex w-90 flex-col gap-3">
      <PageHeader header="Settings" subheader={"Overview"} />
      <NavigationComp />
    </div>
  );
};

export default Settings_Nav;
