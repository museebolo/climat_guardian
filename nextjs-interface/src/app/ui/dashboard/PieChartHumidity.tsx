"use client";

import { Pie, PieChart } from "recharts";
import { useContext } from "react";
import { getHumiColor } from "@/lib/getColor";
import { ThemeContext } from "@/lib/Theme";

interface CustomizedLabelProps {
  cx?: number | string;
  cy?: number | string;
}

export function PieChartHumidity({
  data,
}: {
  data: number | null | undefined;
}) {
  const { darkMode } = useContext(ThemeContext);

  if (typeof data !== "number" || !Number.isFinite(data)) {
    return (
      <div className="flex h-full w-full flex-col justify-center">
        <h2 className="pr-5">Humidité :</h2>
        <svg
          width={200}
          height={200}
          viewBox="0 0 200 200"
          role="img"
          aria-label="Aucune donnée"
        >
          <circle
            cx={100}
            cy={110}
            r={70}
            fill="none"
            stroke={darkMode ? "#52525b" : "#d4d4d8"}
            strokeWidth={20}
          />
          <text
            x={100}
            y={110}
            fill={darkMode ? "white" : "black"}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={16}
          >
            Aucune donnée
          </text>
        </svg>
      </div>
    );
  }

  const newFade = getHumiColor(data);

  // display the data at the center of the graph
  const renderCustomizedLabel = (props: CustomizedLabelProps) => {
    const cx = Number(props.cx ?? 0);
    const cy = Number(props.cy ?? 0);
    const textColor = darkMode ? "white" : "black";

    return (
      <text
        x={cx}
        y={cy}
        fill={textColor}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={24}
      >
        {`${data.toFixed(2)}%`}
      </text>
    );
  };

  // calculate where the graph ends
  const calculateEndAngle = (humidity: number) => {
    return 270 - humidity * 3.6;
  };

  // prepare data for graph
  const chartData = [{ name: "Humidité", value: data }];

  return (
    <div className="flex h-full w-full flex-col justify-center">
      <h2 className="pr-5">Humidité :</h2>
      <PieChart width={200} height={200}>
        <Pie
          dataKey="value"
          startAngle={270}
          endAngle={calculateEndAngle(data)}
          data={chartData}
          cx={100}
          cy={110}
          innerRadius={60}
          outerRadius={80}
          fill={newFade}
          label={(props) => renderCustomizedLabel(props)}
          labelLine={false}
        />
      </PieChart>
    </div>
  );
}
