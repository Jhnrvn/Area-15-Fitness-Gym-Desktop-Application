// store
import useStore from "../store/global";
// react router
import { Outlet } from "react-router";
// components
import Incident_Nav from "../components/home/incident_report/Incident_Nav";
import CountCard from "../components/ui/CountCard";
// react icon
import { TbMessageReportFilled } from "react-icons/tb";
import { MdReport } from "react-icons/md";
import { IoMdCheckmarkCircle } from "react-icons/io";

const IncidentReportPage = () => {
  const incidentReportLists = useStore((state) => state.incidentReportLists);

  return (
    <section className="scrollbar-hide w-full">
      <div className="min-h-screen p-3">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3">
          <div className="inset-shadow-md flex w-full justify-between rounded-sm bg-white p-3 shadow-sm ring-1 ring-neutral-300">
            <Incident_Nav />
            <div className="flex w-full max-w-200 justify-end gap-3">
              <CountCard
                text="Total Reports"
                textColor="text-blue-700"
                count={incidentReportLists?.total}
                icon="bg-blue-500"
                className="border-blue-400 bg-blue-50"
              >
                <TbMessageReportFilled className="size-6 text-white" />
              </CountCard>

              <CountCard
                text="Resolved"
                textColor="text-emerald-700"
                count={incidentReportLists?.resolved}
                icon="bg-emerald-500"
                className="border-emerald-400 bg-emerald-50"
              >
                <IoMdCheckmarkCircle className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Unresolved"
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

export default IncidentReportPage;
