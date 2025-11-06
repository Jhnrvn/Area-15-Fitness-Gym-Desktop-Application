import { useState } from "react";
import useStore from "../../../store/global";
// components
import Spinner from "../../ui/Spinner";
// helper
import timeAgo from "./helpers/timeAge";
// services
import { confirmOrder, cancelOrder } from "../../../services/product";

const CancelBtn = ({ order }) => {
  const [loading, setLoading] = useState(false);

  // store actions
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const hideModal = useStore((state) => state.hideModal);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  const cancelOrderHandler = async () => {
    try {
      hideModal();
      setLoading(true);

      const res = await cancelOrder(order._id);
      if (!res.success) throw new Error(res.message);

      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });

      setProductFetchTrigger();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const cancelOrderPrompt = () => {
    setModal({
      header: "Cancel Order",
      message: "Are you sure you want to cancel this order?",
      success: false,
    });
    setModalAction(() => cancelOrderHandler());
  };
  return (
    <div className="flex justify-end">
      <button
        type="button"
        disabled={loading}
        onClick={cancelOrderPrompt}
        className="flex w-20 cursor-pointer items-center gap-1 rounded-sm bg-red-500 px-4 py-2 text-xs font-medium text-white transition-colors duration-300 ease-in-out hover:bg-red-600 disabled:opacity-60"
      >
        {loading ? <Spinner className="size-4 fill-white" /> : "Cancel"}
      </button>
    </div>
  );
};

const ConfirmBtn = ({ order }) => {
  const [loading, setLoading] = useState(false);

  // store actions
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const hideModal = useStore((state) => state.hideModal);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  const confirmOrderHandler = async () => {
    try {
      hideModal();
      setLoading(true);

      const res = await confirmOrder(order._id);
      if (!res.success) throw new Error(res.message);

      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });

      setProductFetchTrigger();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const confirmOrderPrompt = () => {
    setModal({
      header: "Confirm Order",
      message: "Are you sure you want to confirm this order?",
      success: true,
    });
    setModalAction(() => confirmOrderHandler());
  };

  return (
    <div className="flex justify-end">
      <button
        type="button"
        disabled={loading}
        onClick={confirmOrderPrompt}
        className="flex w-20 cursor-pointer items-center justify-center gap-1 rounded-sm bg-emerald-600 text-xs font-medium text-white transition-colors duration-300 ease-in-out hover:bg-emerald-700 disabled:opacity-60"
      >
        {loading ? <Spinner className="size-4 fill-white" /> : "Confirm"}
      </button>
    </div>
  );
};

const PendingOrderCard = ({ order }) => {
  const setViewProof = useStore((state) => state.setViewProof);

  return (
    <div className="flex flex-col gap-4 rounded-md border border-gray-200 bg-white p-4 shadow-sm">
      {/* Buyer Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-sm font-bold text-gray-700">
            <img src={order.member.profile_picture} alt="" />
          </div>
          <div>
            <h1 className="text-sm font-medium text-gray-900">
              {order.member.firstName} {order.member.lastName}
            </h1>
            <p className="text-xs text-gray-500">
              {new Date(order.createdAt).toLocaleDateString()} •{" "}
              {order.transaction_method}
            </p>
          </div>
        </div>
        <span
          className={`rounded-sm bg-yellow-100 px-2 py-1 text-xs font-medium ${
            order.status === "Pending"
              ? "text-yellow-600"
              : order.status === "Confirmed"
                ? "text-green-600"
                : "text-gray-500"
          }`}
        >
          {order.status}
        </span>
      </div>

      {/* Product Info */}
      <div className="flex gap-3">
        <img
          src={order.product.product_image}
          alt={order.product.product_name}
          className="h-30 w-30 rounded-sm object-cover"
        />
        <div className="flex flex-col justify-between text-sm">
          <p className="font-medium text-gray-900">
            {order.product.product_name}
          </p>
          <p className="text-gray-600">Qty: {order.product_quantity}</p>
          <p className="font-medium text-blue-700">
            ₱ {order.total_amount.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Proof of Payment */}
      {order.transaction_method === "Gcash" && (
        <div className="mt-2 text-sm">
          {order.proof ? (
            <button
              onClick={() => setViewProof(order.proof)}
              className="cursor-pointer rounded-sm bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 transition-colors duration-300 ease-in-out hover:bg-blue-100"
            >
              View Proof
            </button>
          ) : (
            <div className="flex flex-col">
              <p className="text-xs text-gray-500 italic">
                No proof uploaded yet.{" "}
              </p>

              <span className="text-xs text-red-500 not-italic">
                You can cancel this order within 10 minutes if no proof is
                uploaded.
              </span>
              <span className="mt-2 text-xs text-gray-500 not-italic">
                {timeAgo(order.createdAt)}
              </span>
            </div>
          )}
        </div>
      )}

      {/* pending order actions buttons */}
      <div className="flex justify-end gap-2">
        <CancelBtn order={order} />
        <ConfirmBtn order={order} />
      </div>
    </div>
  );
};

export default PendingOrderCard;
