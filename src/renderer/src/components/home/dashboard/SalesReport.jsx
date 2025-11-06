// store
import useStore from "../../../store/global";
// components
import { RefreshBtn } from "../../ui/Buttons";
import MonthlyRevenueChart from "./sales_report/MonthlyRevenueChart";
import ProductSalesChart from "./sales_report/ProductSalesChart";
import RevenueReport from "./sales_report/RevenueReport";
import ProductStocks from "./sales_report/ProductStocks";
import ExpensesForm from "./sales_report/ExpensesForm";
import ExpensesList from "./sales_report/ExpensesList";
import SessionList from "./sales_report/SessionList";
import ProductsList from "./sales_report/ProductsList";
// react icons
import { PiChartBarHorizontalFill } from "react-icons/pi";

const SalesReportHeader = () => {
  // action from store
  const setMembershipsFetchTrigger = useStore(
    (state) => state.setMembershipsFetchTrigger,
  );

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <PiChartBarHorizontalFill className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">Sales Report</h2>
          <p className="text-xs text-gray-600">View sales report</p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <RefreshBtn
          onClick={setMembershipsFetchTrigger}
          className="hover:bg-gray-200"
        />
      </div>
    </div>
  );
};

const SalesReport = () => {
  return (
    <div className="flex min-h-150 flex-col gap-3 border border-gray-300 bg-white p-3 shadow-sm">
      <SalesReportHeader />

      <div className="grid grid-cols-7 gap-3">
        {/* LEFT COLUMN: MonthlyRevenueChart full height */}
        <div className="col-span-2 flex h-full flex-col gap-3">
          <MonthlyRevenueChart className="h-full" />
       
        </div>

        {/* MIDDLE COLUMN: RevenueReport top half, ExpensesForm bottom half */}
        <div className="col-span-3 flex h-full flex-col gap-3">
          <div className="flex-1">
            <RevenueReport />
          </div>
          <div className="flex-1">
            <ExpensesForm />
          </div>
        </div>

        {/* RIGHT COLUMN: ExpensesList aligned with RevenueReport */}
        <div className="col-span-2 flex flex-col gap-3">
          <ExpensesList className="h-full" />
          <SessionList />
          <ProductsList />
        </div>
      </div>
    </div>
  );
};

export default SalesReport;
