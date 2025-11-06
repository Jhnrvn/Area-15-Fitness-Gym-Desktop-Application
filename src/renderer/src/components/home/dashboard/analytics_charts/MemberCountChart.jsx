import useStore from "../../../../store/global";
import Chart from "react-apexcharts";

const Header = () => {
  return (
    <div className="mb-2 w-full rounded-sm border border-blue-400 bg-blue-50 p-3">
      <h2 className="font-semibold text-blue-700">Active Membership</h2>
      <p className="text-xs text-blue-700">
        Displays the total number of currently active memberships.
      </p>
    </div>
  );
};

const MembershipCountSkeleton = () => {
  return (
    <div className="flex h-full flex-col place-content-end items-end gap-3 rounded-sm border border-gray-300 p-3">
      <div className="h-15 w-full animate-pulse rounded-sm bg-gray-200"></div>

      <div className="h-full w-full animate-pulse rounded-sm bg-gray-200"></div>
    </div>
  );
};

const MemberCountChart = () => {
  const activePlans = useStore((state) => state.activePlans);
  if (!activePlans) return <MembershipCountSkeleton />;
  const { categories = [], counts = [] } = activePlans || {};

  const options = {
    fill: {
      colors: [
        "#FDE047", // clean yellow
        "#FACC15", // golden yellow
        "#EAB308", // rich golden
        "#F59E0B", // amber (mid–orange tone starts here)
        "#D97706", // warm orange
        "#B45309", // deeper amber-orange
        "#92400E", // burnt orange
        "#78350F", // dark warm amber (contrast)
      ],
    },
    chart: {
      type: "bar",
      height: 320,
      parentHeightOffset: 0,
      toolbar: {
        show: true,
        tools: {
          zoom: false,
          pan: false,
          download: false,
          selection: false,
          reset: false,
        },
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 2,
        borderRadiusApplication: "end",
        horizontal: true,
        barHeight: "25px",
        distributed: true,
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "13px",
        fontWeight: "bold",
      },
    },
    grid: { padding: { bottom: 0 } },

    xaxis: {
      categories: [...categories],
    },
  };

  const series = [
    {
      data: [...counts],
    },
  ];

  return (
    <div className="grid h-full items-center rounded-sm border border-gray-300 md:p-3">
      <Header />
      <Chart
        options={options}
        series={series}
        height={340}
        width={"100%"}
        type="bar"
      />
    </div>
  );
};

export default MemberCountChart;
