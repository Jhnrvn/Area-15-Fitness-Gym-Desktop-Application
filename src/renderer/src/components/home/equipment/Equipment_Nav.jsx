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
      <ul className="flex gap-2">
        <NavLink
          to="/equipment/all-equipment"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
          }}
        >
          <li>All Equipment</li>
        </NavLink>
        {user.role === "Admin" ? (
          <NavLink
            to="/equipment/add-equipment"
            className={({ isActive }) => {
              return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "text-black"} `;
            }}
          >
            <li>Add Equipment</li>
          </NavLink>
        ) : null}
      </ul>
    </nav>
  );
};

const Equipments_Nav = () => {
  return (
    <div className="flex flex-col gap-3">
      <PageHeader header={"Manage"} subheader={"Equipment"} />
      <NavigationComp />
    </div>
  );
};

export default Equipments_Nav;
