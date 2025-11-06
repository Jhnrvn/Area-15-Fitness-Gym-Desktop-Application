import React from "react";
import Chart from "react-apexcharts";
// store
import useStore from "../../../../store/global";

const Header = () => {
  return (
    <div className="mb-2 w-full rounded-sm border border-blue-400 bg-blue-50 p-3">
      <h2 className="font-semibold text-blue-700">Biometric Enrollment</h2>
      <p className="text-xs text-blue-700 xl:line-clamp-1">
        Members with and without biometrics enrolled.
      </p>
    </div>
  );
};

const BiometricSkeleton = () => {
  return (
    <div className="flex h-full flex-col place-content-end items-end gap-3 rounded-sm border border-gray-300 p-3">
      <div className="h-15 w-full animate-pulse rounded-sm bg-gray-200"></div>

      <div className="h-full w-full animate-pulse rounded-sm bg-gray-200"></div>
    </div>
  );
};

const BiometricChart = () => {
  const membersList = useStore((state) => state.membersList);

  if (!membersList) return <BiometricSkeleton />;

  const { enrolled = 0, notEnrolled = 0 } = membersList?.biometric || {};

  const series = [enrolled, notEnrolled];

  const options = {
    chart: {
      type: "donut",
      toolbar: { show: false },
    },
    labels: ["Enrolled", "Not Enrolled"],
    colors: ["#FDD835", "#9C27B0"], // purple and light purple
    legend: {
      position: "bottom",
      fontSize: "11px",
      labels: {
        colors: "#4B5563",
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${val.toFixed(1)}%`,
      style: {
        fontSize: "11px",
        fontWeight: "500",
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            name: {
              show: true,
              color: "#6B7280",
              fontSize: "12px",
              fontWeight: 500,
            },
            value: {
              show: true,
              fontSize: "14px",
              fontWeight: 600,
              color: "#1F2937",
              formatter: (val) => `${parseInt(val)}`,
            },
            total: {
              show: true,
              label: "Enrolled",
              fontSize: "13px",
              fontWeight: 600,
              color: "#6B21A8",
              formatter: () => `${enrolled}`,
            },
          },
        },
      },
    },
  };

  return (
    <div className="h-full rounded-sm border border-gray-300 md:p-3">
      <Header />
      <div className="flex items-center justify-center">
        <Chart
          options={options}
          series={series}
          type="donut"
          width={"60%"}
          height={200}
        />
      </div>
    </div>
  );
};

export default BiometricChart;
