// react hooks
import { useState } from "react";
// store
import useStore from "../../../../store/global";
// components
import Spinner from "../../../ui/Spinner";
// react icons
import { MdDeleteForever } from "react-icons/md";

const Header = () => {
  return (
    <div className="w-full rounded-sm border border-yellow-400 bg-yellow-50 p-3">
      <h2 className="font-semibold text-yellow-700">Daily Sessions</h2>
      <p className="text-xs text-yellow-700">
        View all sessions recorded for the selected day.
      </p>
    </div>
  );
};

const SessionCard = ({ title, totalAmount = 0, quantity = 0 }) => {
  return (
    <div className="flex items-center justify-between rounded-sm border border-gray-300 bg-white p-3 shadow-sm">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-gray-500">
          Quantity: <span className="font-semibold">{quantity}</span>
        </p>
      </div>
      <p className="text-sm text-yellow-700 italic">
        ₱ {totalAmount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
      </p>
    </div>
  );
};

const SessionList = () => {
  const dailyRevenue = useStore((state) => state.dailyRevenue);
  const sessions =
    dailyRevenue?.data?.memberships?.length > 0
      ? dailyRevenue?.data?.memberships
      : [];

  return (
    <div className="flex h-65 w-full flex-col gap-3 rounded-sm border border-gray-300 p-3">
      <Header />
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {sessions.length > 0 ? (
          sessions.map((session) => (
            <SessionCard
              key={session._id}
              title={session._id}
              totalAmount={session.totalAmount}
              quantity={session.quantity}
            />
          ))
        ) : (
          <p className="text-center text-sm text-gray-500">
            No sessions recorded for this day.
          </p>
        )}
      </div>
    </div>
  );
};

export default SessionList;
