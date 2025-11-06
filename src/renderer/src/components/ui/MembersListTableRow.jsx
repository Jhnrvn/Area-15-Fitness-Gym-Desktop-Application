// react hooks
import { useState } from "react";
// react router
import { Link } from "react-router";
// store
import useStore from "../../store/global";
// components
import Spinner from "./Spinner";
// react icons
import { TbFingerprint } from "react-icons/tb";
import { TbFingerprintScan } from "react-icons/tb";
// helper
import {
  getRemainingDays,
  displayInTime,
  displayOutTime,
  memberAttendanceChecker,
} from "../home/members/helpers/members.helper";
// services
import { memberClockIn, memberClockOut } from "../../api/members";
import { getFingerprint } from "../../services/fingerprint_reader";

const MemberProfile = ({ member }) => {
  return (
    <div>
      <img
        src={member.profile_picture}
        alt="member profile icon"
        className="size-13"
      />
    </div>
  );
};

const MembershipPlanStatus = ({ member }) => {
  const remainingDays = getRemainingDays(member.currentPlan?.endDate);

  if (!member.currentPlan?.endDate) {
    return <p>N/A</p>;
  }
  return (
    <p className={`${remainingDays || "text-red-600"}`}>
      {remainingDays ? remainingDays + " day(s) remaining" : "Expired"}
    </p>
  );
};

const EnrollButton = () => {
  return (
    <Link to="/members/all-members/biometric-enrollment" type="button">
      <button className="verify-btn cursor-pointer rounded-md p-2 text-blue-600 transition-colors duration-300 ease-in-out hover:bg-gray-200">
        <TbFingerprintScan className="pointer-events-none size-10" />
      </button>
    </Link>
  );
};

const VerifyButton = ({ member }) => {
  // for displaying loading spinner
  const [loading, setLoading] = useState(false);
  const alreadyTimeIn = memberAttendanceChecker(member.attendance);

  // state and action from store
  const setModal = useStore((state) => state.setModal);
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );
  const setShowBackdrop = useStore((state) => state.setShowBackdrop);
  const hideBackdrop = useStore((state) => state.hideBackdrop);

  // check if the user need to renew membership before allowing clock in
  const remainingDays = getRemainingDays(member.currentPlan?.endDate);

  // clock in
  const timeIn = async () => {
    try {
      setLoading(true);
      const res = await memberClockIn(member._id);
      if (!res.success) throw new Error(res.message);
      setModal(res);
      setFetchMembersTrigger();
    } catch (error) {
      setModal({ header: "Error! ", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  // clock out
  const timeOut = async () => {
    try {
      setLoading(true);
      const res = await memberClockOut(member._id);
      if (!res.success) throw new Error(res.message);
      setModal(res);
      setFetchMembersTrigger();
    } catch (error) {
      setModal({ header: "Error! ", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  const verificationHandler = async (e) => {
    e.stopPropagation();

    // controller
    const controller = new AbortController();
    const signal = controller.signal;

    try {
      setShowBackdrop();
      setLoading(true);

      //  Start the helper .exe
      const result = window.fingerprint.start();
      console.log("Helper started:", result);

      // Listen for helper close
      window.fingerprint.onClose((data) => {
        controller.abort();
        hideBackdrop();
        console.log("Helper closed with code:", data.exitCode);
      });

      const response = await getFingerprint({ id: member._id, signal });
      console.log(response);
      if (response.message === "Verification failed after maximum attempts.") {
        return setModal({
          header: "Error! ",
          message: response.message,
          success: false,
        });
      }

      if (!response.success) {
        throw new Error(response.message);
      }

      if (alreadyTimeIn.length > 0) {
        timeOut();
      } else {
        timeIn();
      }
    } catch (error) {
      hideBackdrop();
      console.error("Error running fingerprint helper:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      title={remainingDays ? "Verify" : "Renew membership first"}
      onClick={verificationHandler}
      disabled={remainingDays ? false : true}
      className={`verify-btn rounded-md p-2 text-emerald-600 transition-colors duration-300 ease-in-out ${remainingDays ? "cursor-pointer hover:bg-gray-200" : "cursor-not-allowed opacity-50"}`}
    >
      {loading ? (
        <div className="p-1">
          <Spinner className="size-8 fill-emerald-600" />
        </div>
      ) : (
        <TbFingerprint className="pointer-events-none size-10" />
      )}
    </button>
  );
};

// member table row component
const MembersListTableRow = ({ member }) => {
  const membership = member?.currentPlan?.plan;

  // setter from store
  const setShowMemberInfo = useStore((state) => state.setShowMemberInfo);

  function showMemberInfoHandler(e) {
    if (e.target.tagName !== undefined) {
      setShowMemberInfo(member);
    }
  }

  const hoverEffect = (e) => {
    {
      // Add hover effect only if not over verify button
      const tr = e.currentTarget;
      const verifyButton = tr.querySelector(".verify-btn");
      verifyButton?.addEventListener("mouseenter", () => {
        tr.classList.remove("hover:bg-gray-200");
        tr.style.backgroundColor = ""; // reset background
      });
      verifyButton?.addEventListener("mouseleave", () => {
        tr.classList.add("hover:bg-gray-200");
      });
    }
  };

  return (
    <tr
      className="group cursor-pointer border-t border-gray-300 text-xs transition-colors duration-300 even:bg-gray-100 hover:bg-gray-200"
      onMouseEnter={(e) => hoverEffect(e)}
      onClick={(e) => showMemberInfoHandler(e)}
    >
      <td className="flex w-25 items-center justify-center p-2 font-medium">
        <MemberProfile member={member} />
      </td>
      <td className="w-30 text-center font-medium">
        <p className="truncate">{member.firstName + " " + member.lastName}</p>
      </td>
      <td className="p-2 text-center font-medium">{member.member_type}</td>
      <td className="p-2 text-center font-medium">
        {membership?.plan_name || "No Plan"}
      </td>
      <td className="p-2 text-center font-medium">
        <MembershipPlanStatus member={member} />
      </td>

      {/* display user time in  */}
      <td className="w-20 p-2 text-center font-medium">
        {displayInTime(member.attendance)}
      </td>

      {/* display user time out  */}
      <td className="w-20 p-2 text-center font-medium">
        {displayOutTime(member.attendance)}
      </td>
      <td className="w-25 p-2 text-center font-medium">
        {member.isEnrolled ? (
          <VerifyButton member={member} />
        ) : (
          <EnrollButton />
        )}
      </td>
    </tr>
  );
};

export default MembersListTableRow;
