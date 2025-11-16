import React from "react";
import { Chart } from "react-google-charts";

import AdminService from "../api/admin";

const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];



export const options = {
  title: "",
  legend: { position: "none" },
  colors: ["#e7711c"],
  histogram: { lastBucketPercentile: 5 },
  vAxis: { scaleType: "mirrorLog" },
};

export function BookingCharte() {

  const [data, setData] = React.useState([
    ["Booking", "Count"],
    [0, ""], // Default empty data
  ]);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await AdminService.getRCLast5Month();
                
        // Format the data for Google Charts histogram
        // This structure needs to be adjusted based on your actual API response forma
        const formattedData = [
          ["Booking", "Count"],
          ...result.map(item => [months[item.month-1] || "", item.num || 0])
        ];
        
        setData(formattedData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <Chart
      chartType="Histogram"
      width="100%"
      height="400px"
      data={data}
      options={options}
    />
  );
}
