// react hooks
import { useState } from "react";
// store
import useStore from "../../store/global";
// react router
import { NavLink } from "react-router";
// components
import { NavBtn } from "../ui/Buttons";
// react icons
import {
  RiDashboardFill,
  RiFileList3Fill,
  RiAdminFill,
  RiSettings5Fill,
} from "react-icons/ri";
import { FaUsers } from "react-icons/fa6";
import { MdReport, MdReviews, MdCardMembership } from "react-icons/md";
import { TbBarbellFilled } from "react-icons/tb";
import { LuLogs } from "react-icons/lu";
import { AiFillProduct } from "react-icons/ai";

// styles
import styles from "../../assets/styles/sidebar.module.css";
// area 15 fitness gym logo
import logo from "../../assets/imgs/A15FG_icon.png";

// logo container
const LogoContainer = () => {
  return (
    <div className="mt-2 mb-10 flex w-full items-center justify-center">
      <img
        src={logo}
        alt="area 15 fitness gym logo"
        className="w-16 min-w-16"
      />
    </div>
  );
};

const NavBar = () => {
  const user = useStore((state) => state.user);
  const orders = useStore((state) => state.orders);
  const pending = orders.filter((order) => order.status === "Pending").length;

  return (
    <>
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
        }
      >
        <NavBtn className="w-16 min-w-16">
          <RiDashboardFill className="size-6" />
        </NavBtn>
        <p className="w-full text-sm text-nowrap">Dashboard</p>
      </NavLink>

      <NavLink
        to="/members"
        className={({ isActive }) =>
          `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
        }
      >
        <NavBtn className="w-16 min-w-16">
          <FaUsers className="size-6" />
        </NavBtn>
        <p className="w-full text-sm text-nowrap">Members</p>
      </NavLink>

      <NavLink
        to="/membership"
        className={({ isActive }) =>
          `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
        }
      >
        <NavBtn className="w-16 min-w-16">
          <MdCardMembership className="size-6" />
        </NavBtn>
        <p className="w-full text-sm text-nowrap">Membership</p>
      </NavLink>

      <NavLink
        to="/equipment"
        className={({ isActive }) =>
          `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
        }
      >
        <NavBtn className="w-16 min-w-16">
          <TbBarbellFilled className="size-6" />
        </NavBtn>
        <p className="w-full text-sm text-nowrap">Equipment</p>
      </NavLink>

      <NavLink
        to="/products"
        className={({ isActive }) =>
          `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
        }
      >
        <NavBtn className="relative w-16 min-w-16">
          <AiFillProduct className="size-6" />
          {pending > 0 && (
            <p className="absolute top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              {pending}
            </p>
          )}
        </NavBtn>
        <p className="w-full text-sm text-nowrap">Products</p>
      </NavLink>

      <NavLink
        to="/incident-report"
        className={({ isActive }) =>
          `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
        }
      >
        <NavBtn className="w-16 min-w-16">
          <MdReport className="size-6" />
        </NavBtn>
        <p className="w-full text-sm text-nowrap">Incident Report</p>
      </NavLink>

      <NavLink
        to="/reviews"
        className={({ isActive }) =>
          `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
        }
      >
        <NavBtn className="w-16 min-w-16">
          <MdReviews className="size-6" />
        </NavBtn>
        <p className="w-full text-sm text-nowrap">Reviews</p>
      </NavLink>

      {/* {user.role === "Admin" ? (
        <NavLink
          to="/logs"
          className={({ isActive }) =>
            `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
          }
        >
          <NavBtn className="w-16 min-w-16">
            <LuLogs className="size-6" />
          </NavBtn>
          <p className="w-full text-sm text-nowrap">Logs</p>
        </NavLink>
      ) : null} */}

      {user.role === "Admin" ? (
        <NavLink
          to="/staff"
          className={({ isActive }) =>
            `${isActive ? styles.active : ""} border-a15fg-black hover:bg-a15fg-black-2 flex items-center gap-2 border-x-4 border-y-2 text-white transition-colors duration-300 ease-in`
          }
        >
          <NavBtn className="w-16 min-w-16">
            <RiAdminFill className="size-6" />
          </NavBtn>
          <p className="w-full text-sm text-nowrap">Staff</p>
        </NavLink>
      ) : null}
    </>
  );
};

// navigation button
const Settings = () => {
  const [btnHover, setBtnHover] = useState(false);

  function mouseEnterHandler() {
    setBtnHover(true);
  }

  function mouseLeaveHandler() {
    setBtnHover(false);
  }

  return (
    <NavLink
      to="/logs"
      className={({ isActive }) => {
        return `hover:bg-a15fg-black-2 absolute bottom-10 flex w-full cursor-pointer items-center gap-2 transition-colors duration-300 ease-in-out ${isActive ? "text-a15fg-yellow" : "text-white"}`;
      }}
      onMouseEnter={mouseEnterHandler}
      onMouseLeave={mouseLeaveHandler}
    >
      <NavBtn className="min-w-18">
        <LuLogs
          className={`size-6 transition-colors duration-300 ease-in-out ${btnHover ? "bg-a15fg-black-2" : ""}`}
        />
      </NavBtn>
      <p className="w-full text-sm text-nowrap">Logs</p>
    </NavLink>
  );
};

// sidebar parent component
const SideBar = () => {
  const user = useStore((state) => state.user);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function mouseEnterHandler() {
    setSidebarOpen(true);
  }

  function mouseLeaveHandler() {
    setSidebarOpen(false);
  }

  return (
    <nav
      className={`bg-a15fg-black fixed z-30 h-full w-18 overflow-hidden transition-all duration-300 ease-in-out ${sidebarOpen ? "w-55" : ""}`}
      onMouseEnter={mouseEnterHandler}
      onMouseLeave={mouseLeaveHandler}
    >
      <LogoContainer />
      <ul className="flex flex-col gap-2">
        <NavBar />
        {user.role === "Admin" ? <Settings /> : null}
      </ul>
    </nav>
  );
};

export default SideBar;
