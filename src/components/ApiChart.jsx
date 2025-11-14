import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ApiChart() {
  const [chartData, setChartData] = useState([]);
  const apiURL =
    "https://api.open-meteo.com/v1/forecast?latitude=25.03&longitude=121.56&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FTaipei";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(apiURL);
        const apiData = response.data.daily;
        const transformedData = apiData.time.map((date, index) => {
          const minTemp = apiData.temperature_2m_min[index];
          const maxTemp = apiData.temperature_2m_max[index];
          const tempDiff = parseFloat((maxTemp - minTemp).toFixed(2));
          return {
            name: date.substring(5),
            最低溫: minTemp,
            溫差: tempDiff,
            最高溫: maxTemp,
          };
        });
        transformedData.unshift({ name: "" });
        setChartData(transformedData);
      } catch (error) {
        console.error("抓取資料失敗:", error);
      }
    };
    fetchData();
  }, []);
  return (
    <div style={{ width: "100%" }}>
      <h2>台北一周天氣折線圖</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis label={{ value: "°C", position: "insideLeft" }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="最低溫"
            stroke="#82ca9d"
            activeDot={{ r: 8 }}
          />
          <Line
            type="monotone"
            dataKey="最高溫"
            stroke="#8884d8"
            activeDot={{ r: 8 }}
          />
          <Line
            type="monotone"
            dataKey="溫差"
            stroke="#ff7300"
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
