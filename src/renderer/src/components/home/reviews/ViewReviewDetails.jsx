// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import Spinner from "../../ui/Spinner";
import Ratings from "./Ratings";
// react icon
import { MdClose, MdDeleteForever } from "react-icons/md";
// services
import {
  approveReview,
  removeReview,
  deleteReview,
} from "../../../services/reviews";

const CloseButton = () => {
  const closeViewReview = useStore((state) => state.closeViewReview);

  return (
    <div className="mt-1">
      <div className="flex justify-end">
        <div className="flex h-full justify-end">
          <button
            type="button"
            title="close"
            onClick={closeViewReview}
            className="cursor-pointer rounded-sm border border-gray-300 bg-gray-100 p-1 transition-colors duration-300 ease-in-out hover:border-red-400 hover:bg-red-100"
          >
            <MdClose className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

const UserDetails = ({ info }) => {
  console.log(info);
  return (
    <div className="flex items-center gap-2">
      <img
        src={info.member.profile_picture}
        alt="user profile icon"
        className="size-13"
      />

      <div>
        <p className="text-sm">
          {info.member.firstName + " " + info.member.lastName}
        </p>
        <p className="text-xs text-gray-400">{info.member.member_type}</p>
      </div>
    </div>
  );
};

const ReviewDescription = ({ review }) => {
  return (
    <div className="flex flex-col gap-2 rounded-md bg-gray-100 p-5">
      <p className="text-justify text-xs">"{review.comment}"</p>
    </div>
  );
};

const DeleteBtn = ({ review }) => {
  // loading state
  const [deleteLoading, setDeleteLoading] = useState(false);

  // action from store (reviews slice)
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const closeViewReview = useStore((state) => state.closeViewReview);
  const setReviewsFetchTrigger = useStore(
    (state) => state.setReviewsFetchTrigger,
  );

  const deleteReviewHandler = async () => {
    try {
      setDeleteLoading(true);

      const res = await deleteReview({ id: review._id });

      if (!res.success) throw new Error(res.message);

      setModal({ header: "Success!", message: res.message, success: true });
      setReviewsFetchTrigger();
      closeViewReview();
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setDeleteLoading(false);
    }
  };

  const deleteReviewPrompt = () => {
    setModal({
      header: "Delete Review",
      message: "Are you sure you want to delete this review?",
      success: false,
    });
    setModalAction(() => deleteReviewHandler());
  };

  return (
    <button
      type="button"
      disabled={deleteLoading}
      onClick={deleteReviewPrompt}
      className="flex cursor-pointer justify-center rounded-sm bg-gray-100 px-3 py-2 text-xs text-red-600 transition-colors duration-300 hover:bg-gray-200 hover:text-red-700"
    >
      {deleteLoading ? (
        <Spinner className="size-4 fill-white" />
      ) : (
        <MdDeleteForever className="size-4" />
      )}
    </button>
  );
};

const ApproveBtn = ({ review }) => {
  // loading state
  const [approveLoading, setApproveLoading] = useState(false);

  // action from store (reviews slice)
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const closeViewReview = useStore((state) => state.closeViewReview);
  const setReviewsFetchTrigger = useStore(
    (state) => state.setReviewsFetchTrigger,
  );

  const approveReviewHandler = async () => {
    try {
      setApproveLoading(true);

      const res = await approveReview({ id: review._id });

      if (!res.success) throw new Error(res.message);

      setModal({ header: "Success!", message: res.message, success: true });
      setReviewsFetchTrigger();
      closeViewReview();
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setApproveLoading(false);
    }
  };

  const approveReviewPrompt = () => {
    setModal({
      header: "Approve Review",
      message: "Are you sure you want to approve this review?",
      success: false,
    });

    setModalAction(() => approveReviewHandler());
  };

  return (
    <button
      type="button"
      disabled={approveLoading}
      onClick={approveReviewPrompt}
      className="flex w-30 cursor-pointer justify-center rounded-sm bg-emerald-600 px-3 py-2 text-xs text-white transition-colors duration-300 hover:bg-emerald-700"
    >
      {approveLoading ? (
        <Spinner className="size-4 fill-white" />
      ) : (
        "Post to website"
      )}
    </button>
  );
};

const RemoveBtn = ({ review }) => {
  const [removeLoading, setRemoveLoading] = useState(false);

  // action from store (reviews slice)
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const closeViewReview = useStore((state) => state.closeViewReview);
  const setReviewsFetchTrigger = useStore(
    (state) => state.setReviewsFetchTrigger,
  );

  const removeReviewHandler = async () => {
    try {
      setRemoveLoading(true);

      const res = await removeReview({ id: review._id });

      if (!res.success) throw new Error(res.message);

      setModal({ header: "Success!", message: res.message, success: true });
      setReviewsFetchTrigger();
      closeViewReview();
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setRemoveLoading(false);
    }
  };

  const removeReviewPrompt = () => {
    setModal({
      header: "Remove Review",
      message: "Are you sure you want to remove this review?",
      success: false,
    });
    setModalAction(() => removeReviewHandler());
  };

  return (
    <button
      type="button"
      disabled={removeLoading}
      onClick={removeReviewPrompt}
      className="flex w-20 cursor-pointer justify-center rounded-sm bg-blue-500 px-3 py-2 text-xs text-white transition-colors duration-300 hover:bg-blue-600"
    >
      {removeLoading ? <Spinner className="size-4 fill-white" /> : "Remove"}
    </button>
  );
};

const ActionBtns = ({ review }) => {
  return (
    <div className="absolute right-5 bottom-5 flex justify-end gap-2">
      <DeleteBtn review={review} />
      {review.approved ? (
        <RemoveBtn review={review} />
      ) : (
        <ApproveBtn review={review} />
      )}
    </div>
  );
};

const ViewReviewDetails = ({ info }) => {
  // state from store
  const user = useStore((state) => state.user);

  return (
    <section className="fixed top-0 left-0 z-40 flex h-full w-full items-center justify-center bg-black/40">
      <div className="w-full max-w-100">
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
          <div className="flex h-120 w-100 flex-col gap-3 rounded-md bg-white p-5">
            <CloseButton />
            <div className="flex flex-col gap-5">
              <UserDetails info={info} />
              <Ratings review={info} />
              <ReviewDescription review={info} />
              {user.role === "Admin" && <ActionBtns review={info} />}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default ViewReviewDetails;
