import Chart from "react-apexcharts";
// store
import useStore from "../../../../store/global";

const Header = () => {
  return (
    <div className="mb-2 w-full rounded-sm border border-blue-400 bg-blue-50 p-3">
      <h2 className="font-semibold text-blue-700">Gender Distribution</h2>
      <p className="text-xs text-blue-700">
        Compare male and female member counts.
      </p>
    </div>
  );
};

const GenderSkeleton = () => {
  return (
    <div className="flex h-50 flex-col place-content-end items-end gap-3 rounded-sm border border-gray-300 p-3">
      <div className="h-15 w-full animate-pulse rounded-sm bg-gray-200"></div>

      <div className="h-full w-full animate-pulse rounded-sm bg-gray-200"></div>
    </div>
  );
};

const GenderChart = () => {
  const membersList = useStore((state) => state.membersList);
  if (!membersList) return <GenderSkeleton />;
  const { totalMale = 0, totalFemale = 0 } = membersList?.gender_count || {};

  const options = {
    chart: {
      type: "bar",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 2,
        borderRadiusApplication: "end",
        horizontal: true,
        columnWidth: "70%",
        distributed: true,
      },
    },
    dataLabels: {
      enabled: true,
    },
    xaxis: {
      categories: ["Male", "Female"], // only two categories
    },
    yaxis: {
      title: { text: "Count" },
    },
    colors: ["#9C27B0", "#FDD835"],
    legend: {
      show: false,
      position: "bottom",
    },
  };

  const series = [
    {
      name: "Members",
      data: [totalMale, totalFemale],
    },
  ];

  return (
    <div className="h-full rounded-sm border border-gray-300 md:p-3">
      <Header />
      <Chart
        options={options}
        series={series}
        type="bar"
        width={"100%"}
        height={120}
      />
    </div>
  );
};

export default GenderChart;
