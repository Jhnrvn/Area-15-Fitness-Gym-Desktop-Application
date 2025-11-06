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
          to="/reviews/all-reviews"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>All Reviews</li>
        </NavLink>
        <NavLink
          to="/reviews/approved-reviews"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>Approved Reviews</li>
        </NavLink>
      </ul>
    </nav>
  );
};

const Reviews_Nav = () => {
  return (
    <div className="flex flex-col gap-3">
      <PageHeader header={"Manage"} subheader={"Reviews"} />
      <NavigationComp />
    </div>
  );
};

export default Reviews_Nav;
