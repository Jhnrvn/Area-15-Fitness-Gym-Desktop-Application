// react router
import { Outlet } from "react-router";
// components
import Equipment_Nav from "../components/home/equipment/Equipment_Nav";

const EquipmentPage = () => {
  return (
    <section className="scrollbar-hide w-full">
      <div className="min-h-screen p-3">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3">
          <div className="inset-shadow-md flex w-full justify-between rounded-sm bg-white p-3 shadow-sm ring-1 ring-neutral-300">
            <Equipment_Nav />
          </div>
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default EquipmentPage;
