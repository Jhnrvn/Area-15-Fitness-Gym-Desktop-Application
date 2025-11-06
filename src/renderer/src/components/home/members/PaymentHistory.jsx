// store
import useStore from "../../../store/global";

// components
import PaymentHistoryCard from "./PaymentHistoryCard";

const PaymentHistoryHeader = () => {
  return (
    <div className="mb-2 w-full rounded-md border border-yellow-300 bg-yellow-50 p-3">
      <h2 className="font-semibold text-yellow-700">Payment History</h2>
      <p className="text-xs text-yellow-700">
        View and manage all member payment records to ensure accurate financial
        tracking.
      </p>
    </div>
  );
};

const PaymentHistory = () => {
  const showMemberInfo = useStore((state) => state.showMemberInfo);
  if (!showMemberInfo) return null;

  const transaction = showMemberInfo?.transactions;
  const len = transaction?.length;

  return (
    <section className="flex flex-col gap-2">
      <PaymentHistoryHeader />
      <div className="flex h-96 flex-col gap-3 overflow-scroll rounded-xs border border-gray-300 p-2">
        {len > 0 ? (
          transaction.map((transaction, index) => (
            <PaymentHistoryCard key={index} transaction={transaction} />
          ))
        ) : (
          <p className="text-center text-xs text-gray-600">
            No payment history to display
          </p>
        )}
      </div>
    </section>
  );
};

export default PaymentHistory;
