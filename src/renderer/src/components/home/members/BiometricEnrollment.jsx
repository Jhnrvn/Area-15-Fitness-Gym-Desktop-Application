import { useEffect } from "react";
// store
import useStore from "../../../store/global";
// react icons
import { IoMdTrash } from "react-icons/io";
import { TbFingerprint } from "react-icons/tb";
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6";
// utils
import { formatDate } from "../../../utils/date_helpers";

// services
import {
  enrollFingerprint,
  saveFingerprint,
  deleteFingerprint,
} from "../../../services/fingerprint_reader";

const BiometricEnrollmentHeader = () => {
  return (
    <div className="rounded-md border border-blue-400 bg-blue-100 p-3 text-xs text-blue-700">
      Please enroll your fingerprint to continue. Use your{" "}
      <strong>right index finger</strong> when prompted on the fingerprint
      scanner.
    </div>
  );
};

const EnrollmentBtn = () => {
  const membersList = useStore((state) => state.membersList);
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const setShowBackdrop = useStore((state) => state.setShowBackdrop);
  const hideBackdrop = useStore((state) => state.hideBackdrop);
  const setModal = useStore((state) => state.setModal);
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );
  const displayUpdatedMemberInfo = useStore(
    (state) => state.displayUpdatedMemberInfo,
  );

  // update the member displayed info after members list is updated
  useEffect(() => {
    displayUpdatedMemberInfo(showMemberInfo._id);
  }, [membersList]);

  // Start the fingerprint helper
  const handleClick = async () => {
    console.log("Starting fingerprint helper...");

    // controller
    const controller = new AbortController();
    const signal = controller.signal;

    try {
      setShowBackdrop();

      //  Start the helper .exe
      const result = window.fingerprint.start();
      console.log("Helper started:", result);

      // Listen for helper close
      window.fingerprint.onClose((data) => {
        controller.abort();
        hideBackdrop();
        console.log("Helper closed with code:", data.exitCode);
      });

      //  Call enroll endpoint
      const data = await enrollFingerprint({ signal });

      if (data.success) {
        const message = await saveFingerprint({
          id: showMemberInfo._id,
          fingerprint: data.template,
        });
        setModal(message);
        setFetchMembersTrigger();
      }
    } catch (error) {
      hideBackdrop();
      console.error("Error running fingerprint helper:", error);
    }
  };

  return (
    <button
      type="button"
      title={showMemberInfo.isEnrolled ? "Enrolled" : "Enroll"}
      disabled={showMemberInfo.isEnrolled}
      onClick={handleClick}
      className={`flex w-fit flex-col items-center gap-2 rounded-md border bg-yellow-50 p-4 text-yellow-400 transition-colors duration-300 ease-in-out hover:bg-yellow-400 hover:text-white ${showMemberInfo.isEnrolled ? "pointer-events-none opacity-50" : "cursor-pointer"}`}
    >
      <TbFingerprint className="size-25" />
      <p>Enroll</p>
    </button>
  );
};

const NotEnrolled = () => {
  return (
    <div className="flex items-center justify-between gap-3 bg-gray-100 p-3">
      <FaCircleXmark className="size-6 text-red-500" />
      <div className="w-full">
        <p>Fingerprint not enrolled</p>
        <p className="text-xs text-gray-500">Enroll now</p>
      </div>
    </div>
  );
};

const Enrolled = () => {
  // state from store (member slice)
  const user = useStore((state) => state.user);
  const membersList = useStore((state) => state.membersList);
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );
  const displayUpdatedMemberInfo = useStore(
    (state) => state.displayUpdatedMemberInfo,
  );

  // update the member displayed info after members list is updated
  useEffect(() => {
    displayUpdatedMemberInfo(showMemberInfo._id);
  }, [membersList]);

  const deleteFingerprintHandler = async () => {
    try {
      const res = await deleteFingerprint(
        { id: showMemberInfo._id },
        user.role,
      );
      if (!res.success) throw new Error(res.message);
      setModal(res);
      setFetchMembersTrigger();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    }
  };

  const confirmDelete = () => {
    setModal({
      success: false,
      header: "Delete Fingerprint",
      message: "Are you sure you want to delete this fingerprint?",
    });
    setModalAction(() => {
      deleteFingerprintHandler();
    });
  };

  return (
    <div className="flex items-center justify-between gap-3 bg-gray-100 p-3">
      <FaCircleCheck className="size-6 text-emerald-600" />
      <div className="w-full">
        <p>Fingerprint enrolled</p>
        <p className="text-xs text-gray-500">
          Enrolled on: {formatDate(showMemberInfo.enrolledAt)}
        </p>
      </div>

      {/* delete fingerprint button */}
      <IoMdTrash
        onClick={confirmDelete}
        className="size-6 cursor-pointer text-gray-400 transition-colors duration-300 ease-in-out hover:text-red-500"
      />
    </div>
  );
};

const EnrollmentDetailsContainer = () => {
  const showMemberInfo = useStore((state) => state.showMemberInfo);

  return (
    <div className="flex w-full flex-col gap-2 rounded-md border border-gray-300 p-3">
      <div>Information:</div>
      {showMemberInfo.isEnrolled ? <Enrolled /> : <NotEnrolled />}
    </div>
  );
};

const BiometricEnrollment = () => {
  return (
    <section className="flex flex-col gap-5">
      <BiometricEnrollmentHeader />
      <div className="flex gap-5">
        <EnrollmentBtn />
        <EnrollmentDetailsContainer />
      </div>
    </section>
  );
};

export default BiometricEnrollment;
