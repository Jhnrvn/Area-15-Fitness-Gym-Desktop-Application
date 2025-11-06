import useStore from "../../../../store/global";
import Chart from "react-apexcharts";
import { YearPicker } from "../Filters";

const Header = () => {
  return (
    <div className="mb-2 w-full rounded-sm border border-blue-400 bg-blue-50 p-3">
      <h2 className="font-semibold text-blue-700">Membership Trends</h2>
      <p className="text-xs text-blue-700">
        Track the monthly number of active memberships and regular patrons.
      </p>
    </div>
  );
};

const MembershipTrendsSkeleton = () => {
  return (
    <div className="flex h-full flex-col place-content-end items-end gap-3 rounded-sm border border-gray-300 p-3">
      <div className="h-15 w-full animate-pulse rounded-sm bg-gray-200"></div>
      <div className="h-10 w-40 animate-pulse rounded-sm bg-gray-200"></div>
      <div className="h-full w-full animate-pulse rounded-sm bg-gray-200"></div>
    </div>
  );
};

const MembershipTrendsFilter = () => {
  const selectedYear = useStore((state) => state.selectedYear);
  const setSelectedYear = useStore((state) => state.setSelectedYear);

  return (
    <YearPicker selectedYear={selectedYear} setSelectedYear={setSelectedYear} />
  );
};

const MembershipTrendsChart = () => {
  const membershipTrends = useStore((state) => state.membershipTrends);

  if (!membershipTrends) {
    return <MembershipTrendsSkeleton />;
  }
  const [series1 = [], series2 = []] = membershipTrends?.series || [];

  const series = [
    {
      ...series1,
    },
    {
      ...series2,
    },
  ];

  const labels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const options = {
    fill: {
      colors: [
        "#FDD835",
        "#9C27B0",
        "#F9A825",
        "#F57C00",
        "#F06292",
        "#E040FB",
        "#BA68C8",
        "#9C27B0",
        "#7B1FA2",
        "#4A148C",
      ],
    },
    plotOptions: {
      bar: {
        borderRadius: 2,
        borderRadiusApplication: "end",
        horizontal: false,
        columnWidth: "70%",
      },
    },

    chart: {
      zoom: {
        enabled: false,
        allowMouseWheelZoom: false,
      },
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
      height: 350,
      type: "line",
    },
    stroke: {
      width: [0, 3],
    },
    dataLabels: {
      enabled: true,
      enabledOnSeries: [1],
    },
    yaxis: [
      {
        title: {
          text: "Daily",
        },
      },
      {
        opposite: true,
        title: {
          text: "Other Membership",
        },
      },
    ],
  };

  options.labels = labels;

  return (
    <div className="h-full rounded-sm border border-gray-300 md:p-3">
      <Header />
      <MembershipTrendsFilter />
      <Chart options={options} series={series} height={320} type="line" />
    </div>
  );
};

export default MembershipTrendsChart;
