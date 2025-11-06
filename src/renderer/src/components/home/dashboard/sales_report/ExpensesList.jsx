// react hooks
import { useState } from "react";
//store
import useStore from "../../../../store/global";
// components
import Spinner from "../../../ui/Spinner";
// react icons
import { MdDeleteForever } from "react-icons/md";
// services
import { deleteExpense } from "../../../../services/expenses";

const Header = () => {
  return (
    <div className="w-full rounded-sm border border-red-400 bg-red-50 p-3">
      <h2 className="font-semibold text-red-700">Daily Expenses</h2>
      <p className="text-xs text-red-700">
        View all expenses recorded for the selected day.
      </p>
    </div>
  );
};

const ExpenseCard = ({ title, amount = 0, id }) => {
  // loading
  const [loading, setLoading] = useState(false);

  // state
  const user = useStore((state) => state.user);

  // state and action from store
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  const deleteExpenseHandler = async () => {
    try {
      setLoading(true);
      const res = await deleteExpense(id);
      if (!res.success) {
        const error = new Error(res.message);
        throw error;
      }
      setModal(res);
      setProductFetchTrigger();
    } catch (error) {
      return setModal({
        header: "Error! ",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteExpensePrompt = () => {
    setModal({
      header: "Delete Expense?",
      message: "Are you sure you want to delete this expense?",
      success: false,
    });
    setModalAction(() => deleteExpenseHandler());
  };

  return (
    <div className="flex items-center justify-between rounded-sm border border-gray-300 bg-white p-3 shadow-sm">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-gray-500">
          ₱ {amount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
        </p>
      </div>
      {user.role === "Admin" && (
        <button
          title="Delete"
          disabled={loading}
          onClick={() => deleteExpensePrompt()}
          className="b flex h-8 w-8 items-center justify-center"
        >
          {loading ? (
            <Spinner className="size-5 fill-red-600" />
          ) : (
            <MdDeleteForever className="size-6 cursor-pointer text-red-600 transition-colors duration-300 ease-in-out hover:text-red-800" />
          )}
        </button>
      )}
    </div>
  );
};

const ExpensesList = () => {
  const dailyRevenue = useStore((state) => state.dailyRevenue);
  const expenses =
    dailyRevenue?.data?.expenseDetails.length > 0
      ? dailyRevenue?.data?.expenseDetails
      : dailyRevenue?.data?.expenses || [];

  return (
    <div className="0 flex h-65 w-full flex-col gap-3 rounded-sm border border-gray-300 p-3">
      <Header />
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {expenses.length > 0 ? (
          expenses.map((expense) => (
            <ExpenseCard
              key={expense._id}
              title={expense.title}
              amount={expense.amount}
              id={expense._id}
            />
          ))
        ) : (
          <p className="text-center text-sm text-gray-500">
            No expenses recorded for this day.
          </p>
        )}
      </div>
    </div>
  );
};

export default ExpensesList;
