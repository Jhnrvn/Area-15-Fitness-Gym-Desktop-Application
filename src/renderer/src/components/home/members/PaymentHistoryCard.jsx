import { useState, useEffect } from "react";
// store
import useStore from "../../../store/global";
// component
import Spinner from "../../ui/Spinner";
// utils
import { formatDate } from "../../../utils/date_helpers";
// services
import {
  cancelMembershipTransaction,
  cancelProductPaymentTransaction,
} from "../../../services/transaction";

const PaymentStatus = () => {
  return (
    <div className="rounded-sm bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
      Paid
    </div>
  );
};

const CancelProductPaymentBtn = ({ id }) => {
  const [loading, setLoading] = useState(false);

  // state and action from store
  const user = useStore((state) => state.user);
  const membersList = useStore((state) => state.membersList);
  const setModal = useStore((state) => state.setModal);
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const setModalAction = useStore((state) => state.setModalAction);
  const hideModal = useStore((state) => state.hideModal);
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );
  const displayUpdatedMemberInfo = useStore(
    (state) => state.displayUpdatedMemberInfo,
  );

  // update the member displayed info after members list is updated
  useEffect(() => {
    displayUpdatedMemberInfo(showMemberInfo?._id);
  }, [membersList]);

  const cancelTransactionRequestHandler = async () => {
    hideModal();
    setLoading(true);
    try {
      setLoading(true);
      const res = await cancelProductPaymentTransaction(id);
      if (!res.success) {
        throw new Error(res.message);
      }
      setFetchMembersTrigger();
      setModal(res);
    } catch (error) {
      return setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };
  const undoTransactionHandler = () => {
    if (user.role !== "Admin") {
      return setModal({
        header: "Opss!",
        message:
          "You are not authorized to perform this action. Please contact the admin.",
        success: false,
      });
    }
    setModal({
      header: "Confirm",
      message: "Are you sure you want to cancel this transaction?",
      success: false,
    });
    setModalAction(() => {
      cancelTransactionRequestHandler();
    });
  };

  if (user.role !== "Admin") {
    return (
      <div className="rounded-sm bg-gray-100 py-1">
        <p className="text-center text-xs text-gray-600">
          You are not authorized to perform this action
        </p>
      </div>
    );
  }

  return (
    <button
      disabled={loading}
      onClick={undoTransactionHandler}
      className="text-c flex w-20 cursor-pointer items-center justify-center rounded-sm bg-red-100 py-1 text-xs font-medium text-red-600 transition-colors duration-300 ease-in-out hover:bg-red-200"
    >
      {loading ? <Spinner className="size-4 fill-red-600" /> : <p>Cancel</p>}
    </button>
  );
};

const CancelMembershipBtn = ({ id }) => {
  const [loading, setLoading] = useState(false);

  //state and action from store
  const user = useStore((state) => state.user);
  const membersList = useStore((state) => state.membersList);
  const setModal = useStore((state) => state.setModal);
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  const setModalAction = useStore((state) => state.setModalAction);
  const hideModal = useStore((state) => state.hideModal);
  const setFetchMembersTrigger = useStore(
    (state) => state.setFetchMembersTrigger,
  );
  const displayUpdatedMemberInfo = useStore(
    (state) => state.displayUpdatedMemberInfo,
  );

  // update the member displayed info after members list is updated
  useEffect(() => {
    displayUpdatedMemberInfo(showMemberInfo?._id);
  }, [membersList]);

  const cancelTransactionRequestHandler = async () => {
    hideModal();
    setLoading(true);
    try {
      setLoading(true);
      const res = await cancelMembershipTransaction(id);
      if (!res.success) {
        throw new Error(res.message);
      }
      setFetchMembersTrigger();
      setModal(res);
    } catch (error) {
      return setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const undoTransactionHandler = () => {
    if (user.role !== "Admin") {
      return setModal({
        header: "Opss!",
        message:
          "You are not authorized to perform this action. Please contact the admin.",
        success: false,
      });
    }

    setModal({
      header: "Confirm",
      message: "Are you sure you want to cancel this transaction?",
      success: false,
    });
    setModalAction(() => {
      cancelTransactionRequestHandler();
    });
  };

  if (user.role !== "Admin") {
    return (
      <div className="rounded-sm bg-gray-100 py-1">
        <p className="text-center text-xs text-gray-600">
          You are not authorized to perform this action
        </p>
      </div>
    );
  }

  return (
    <button
      disabled={loading}
      onClick={undoTransactionHandler}
      className="text-c flex w-20 cursor-pointer items-center justify-center rounded-sm bg-red-100 py-1 text-xs font-medium text-red-600 transition-colors duration-300 ease-in-out hover:bg-red-200"
    >
      {loading ? <Spinner className="size-4 fill-red-600" /> : <p>Cancel</p>}
    </button>
  );
};

const ProductPayment = ({ transaction }) => {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex justify-between">
        <div>
          <h1 className="text-sm font-semibold">Product</h1>
          <p className="text-xs text-gray-600">
            {formatDate(transaction.createdAt)}
          </p>
        </div>
        <div>
          <PaymentStatus />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">Item: </p>
          <p className="font-medium">
            {transaction.product.product_name} (x{transaction.product_quantity})
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">Price: </p>
          <p className="font-medium">
            ₱ {transaction.product.product_price.toFixed(2)}
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">Payment Method: </p>
          <p className="font-medium">{transaction.transaction_method}</p>
        </div>
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">Handled By: </p>
          <p className="font-medium">
            {transaction.handled_by.name.firstName +
              " " +
              transaction.handled_by.name.lastName}{" "}
            ({transaction.handled_by.role})
          </p>
        </div>
      </div>

      <hr className="border-a15fg-black border" />

      <div className="flex justify-between">
        <h1 className="text-sm font-semibold">Total Amount:</h1>

        <p className="text-sm">₱ {transaction.total_amount.toFixed(2)}</p>
      </div>

      <div className="mt-3">
        <CancelProductPaymentBtn id={transaction._id} />
      </div>
    </div>
  );
};

const MembershipPayment = ({ transaction }) => {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex justify-between">
        <div>
          <h1 className="text-sm font-semibold">Membership</h1>
          <p className="text-xs text-gray-600">
            {formatDate(transaction.createdAt)}
          </p>
        </div>
        <div>
          <PaymentStatus />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">Plan: </p>
          <p className="font-medium">{transaction.membership_plan.plan_name}</p>
        </div>
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">period: </p>
          <p className="font-medium">
            {formatDate(transaction.startDate)} -{" "}
            {formatDate(transaction.endDate)}
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">Payment Method: </p>
          <p className="font-medium">{transaction.transaction_method}</p>
        </div>
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">
            Discount({transaction.discount_rate * 100}%):{" "}
          </p>
          <p className="font-medium">
            - ₱{" "}
            {(
              transaction.membership_plan.plan_price * transaction.discount_rate
            ).toFixed(2)}
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <p className="text-gray-600">Handled By: </p>
          <p className="font-medium">
            {transaction.handled_by.name.firstName +
              " " +
              transaction.handled_by.name.lastName}{" "}
            ({transaction.handled_by.role})
          </p>
        </div>
      </div>

      <hr className="border-a15fg-black border" />

      <div className="flex justify-between">
        <h1 className="text-sm font-semibold">Total Amount:</h1>

        <p className="text-sm">₱ {transaction.total_amount.toFixed(2)}</p>
      </div>

      <div className="mt-3">
        <CancelMembershipBtn id={transaction._id} />
      </div>
    </div>
  );
};

const PaymentHistoryCard = ({ transaction }) => {
  return (
    <div className="rounded-sm border border-gray-300 p-3">
      {transaction.type === "Product" ? (
        <ProductPayment transaction={transaction} />
      ) : (
        <MembershipPayment transaction={transaction} />
      )}
    </div>
  );
};

export default PaymentHistoryCard;
