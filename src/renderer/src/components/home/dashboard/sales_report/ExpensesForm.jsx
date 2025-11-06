import { useState } from "react";
// store
import useStore from "../../../../store/global";
// components
import Spinner from "../../../ui/Spinner";
// validation
import expenseValidation from "./validations/expenseValidation";
// services
import { addExpense } from "../../../../services/expenses";

const Header = () => {
  return (
    <div className="w-full rounded-sm border border-blue-400 bg-blue-50 p-3">
      <h2 className="font-semibold text-blue-700">Daily Revenue Expenses</h2>
      <p className="text-xs text-blue-700">
        Add or update the expense for a specific date.
      </p>
    </div>
  );
};

const ExpensesForm = () => {
  // loading
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    amount: 0,
    date: "",
  });

  // state and action from store
  const user = useStore((state) => state.user);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  const formChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const resetForm = () => {
    setFormData({
      title: "",
      amount: 0,
      date: "",
    });
  };

  const expenseSubmitHandler = async () => {
    try {
      setLoading(true);
      const response = await addExpense(formData, user.role);
      if (!response.success) {
        throw new Error(response.message);
      }
      setModal(response);
      resetForm();
      setProductFetchTrigger();
    } catch (error) {
      setModal({
        success: false,
        header: "Something went wrong",
        message: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const expenseFormSubmitPrompt = (e) => {
    e.preventDefault();

    const message = expenseValidation(formData);
    if (!message.success) {
      return setModal(message);
    }
    setModal({
      header: "Add Expense",
      message: "Are you sure you want to add this expense? ",
      success: false,
    });
    setModalAction(() => expenseSubmitHandler());
  };

  return (
    <form
      onSubmit={expenseFormSubmitPrompt}
      className="relative flex h-full w-full flex-col gap-3 rounded-sm border border-gray-300 p-3"
    >
      <Header />

      <div className="flex gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="text-sm font-medium">
            Expense Title <span className="font-extrabold text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="e.g. Protein Bar Restock"
            value={formData.title}
            onChange={(e) => formChangeHandler(e)}
            className="h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 placeholder:text-gray-400 focus:bg-white focus:outline-gray-700"
            required
          />
          <p className="text-xs font-medium text-gray-700">
            Enter a short and descriptive title for this expense
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="amount" className="text-sm font-medium">
            Amount <span className="font-extrabold text-red-500">*</span>
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            placeholder="Enter expense amount"
            value={formData.amount}
            onChange={(e) => formChangeHandler(e)}
            className="h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 placeholder:text-gray-400 focus:bg-white focus:outline-gray-700"
            required
          />
          <p className="text-xs font-medium text-gray-700">
            Input the total amount spent for this transaction
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="date" className="text-sm font-medium">
          Date <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={(e) => formChangeHandler(e)}
          className="h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          required
        />
        <p className="text-xs font-medium text-gray-700">
          Select the specific date this expense occurred
        </p>
      </div>

      <button
        type="submit"
        disabled={user.role !== "Admin" || loading}
        className={`absolute right-3 bottom-3 mt-2 h-10 w-30 cursor-pointer rounded-sm text-sm font-medium text-white transition disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 ${
          loading
            ? "cursor-not-allowed bg-gray-400"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        Add Expense
      </button>
    </form>
  );
};

export default ExpensesForm;
