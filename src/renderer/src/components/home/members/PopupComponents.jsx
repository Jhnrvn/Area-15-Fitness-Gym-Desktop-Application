// i: all components are for the member popup form
// react router
import { NavLink, Outlet } from "react-router";
// store
import useStore from "../../../store/global";
import { MdClose } from "react-icons/md";
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import styles from "../../../assets/styles/popup.module.css";

const PopupHeader = ({ member }) => {
  const clearShowMemberInfo = useStore((state) => state.clearShowMemberInfo);

  // function to get initials of the member first name and last name
  function getInitials() {
    return (
      member.firstName.split("")[0].toUpperCase() +
      member.lastName.split("")[0].toUpperCase()
    );
  }

  // todo: display avatar image
  // function to get the color of the avatar
  const avatarColor =
    member.gender === "Male" ? "bg-blue-500" : "bg-purple-500";

  return (
    <>
      <div className="mt-1">
        <div className="flex justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex size-13 items-center justify-center rounded-full text-xl font-medium text-white ${avatarColor}`}
            >
              <img
                src={member.profile_picture}
                alt="member profile icon"
                className="size-13"
              />
            </div>

            <div className="flex flex-col">
              <h1 className="font-medium">
                {member.firstName} {member.lastName}
              </h1>
              <p className="text-xs text-gray-500">{member.member_type}</p>
            </div>
          </div>
          <div className="flex h-full justify-end">
            <button
              type="button"
              title="close"
              onClick={clearShowMemberInfo}
              className="cursor-pointer rounded-sm border border-gray-300 bg-gray-100 p-1 transition-colors duration-300 ease-in-out hover:border-red-400 hover:bg-red-100"
            >
              <MdClose className="text-red-500" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const PopupNav = () => {
  return (
    <nav className="w-full">
      <ul className="flex w-full gap-2 rounded-sm bg-gray-100 p-2">
        <NavLink
          to="/members/all-members/member-attendance"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "bg-white text-black"} `;
          }}
        >
          <li>Attendance</li>
        </NavLink>
        <NavLink
          to="/members/all-members/biometric-enrollment"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "bg-white text-black"} `;
          }}
        >
          <li>Biometric</li>
        </NavLink>
        <NavLink
          to="/members/all-members/member-membership"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "bg-white text-black"} `;
          }}
        >
          <li>Membership</li>
        </NavLink>
        <NavLink
          to="/members/all-members/member-details"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "bg-white text-black"} `;
          }}
        >
          <li>Details</li>
        </NavLink>
        <NavLink
          to="/members/all-members/member-payments"
          className={({ isActive }) => {
            return `border-a15fg-black rounded-sm border p-2 px-3 text-sm transition duration-300 ease-in-out ${isActive ? styles.active : "bg-white text-black"} `;
          }}
        >
          <li>Payments</li>
        </NavLink>
      </ul>
    </nav>
  );
};

const MemberPopupMain = ({ member }) => {
  return (
    <section className="fixed top-0 left-0 z-40 flex h-full w-full items-center justify-center bg-black/40">
      <div className="w-full max-w-150">
        <AnimatedContent
          distance={0}
          direction="vertical"
          reverse={true}
          duration={0.3}
          ease="power3.out"
          initialOpacity={0.1}
          animateOpacity
          scale={1.1}
          threshold={0.3}
          delay={0}
        >
          <div className="flex h-160 w-150 flex-col gap-3 rounded-md bg-white p-5">
            <PopupHeader member={member} />
            <PopupNav />
            <Outlet />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export { MemberPopupMain };
