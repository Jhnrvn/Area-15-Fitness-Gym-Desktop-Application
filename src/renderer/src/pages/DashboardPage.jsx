// store
import useStore from "../store/global";
// react router
import { Outlet } from "react-router";
// components
import Dashboard_Nav from "../components/home/dashboard/Dashboard_Nav";
import CountCard from "../components/ui/CountCard";
// react icons
import { FaUserGroup } from "react-icons/fa6";
import { AiFillProduct } from "react-icons/ai";
import { LuPhilippinePeso } from "react-icons/lu";
import { MdReviews, MdReport } from "react-icons/md";

const DashboardPage = () => {
  const membersList = useStore((state) => state.membersList);
  const orders = useStore((state) => state.orders);
  const incidentReportLists = useStore((state) => state.incidentReportLists);
  const reviews = useStore((state) => state.reviews);
  const productSales = useStore((state) => state.productSales);
  const totalAmount = membersList?.totalAmount || 0;
  const { totalSalesAmount = 0 } = productSales;
  return (
    <section className="w-full">
      <div className="min-h-screen p-3">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3">
          <div className="inset-shadow-md flex w-full justify-between rounded-sm bg-white p-3 shadow-sm ring-1 ring-neutral-300">
            <Dashboard_Nav />
            <div className="flex w-full max-w-200 gap-3">
              <CountCard
                text="Members"
                textColor="text-blue-700"
                count={membersList?.total}
                icon="bg-blue-500"
                className="border-blue-400 bg-blue-50"
              >
                <FaUserGroup className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Session"
                textColor="text-emerald-700"
                count={totalAmount.toLocaleString("en-PH", {
                  minimumFractionDigits: 2,
                })}
                icon="bg-emerald-500"
                className="border-emerald-400 bg-emerald-50"
              >
                <LuPhilippinePeso className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Products"
                textColor="text-yellow-700"
                count={
                  totalSalesAmount.toLocaleString("en-PH", {
                    minimumFractionDigits: 2,
                  }) || 0
                }
                icon="bg-yellow-500"
                className="border-yellow-400 bg-yellow-50"
              >
                <LuPhilippinePeso className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Reports"
                textColor="text-red-700"
                count={incidentReportLists?.pending}
                icon="bg-red-500"
                className="border-red-400 bg-red-50"
              >
                <MdReport className="size-6 text-white" />
              </CountCard>
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
