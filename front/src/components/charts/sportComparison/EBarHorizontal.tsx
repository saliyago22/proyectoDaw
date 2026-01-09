import React from "react";
import ReactECharts from "echarts-for-react";
import "./EBarHorizontal.css";

type SportData = {
  sport: string;
  tokyoactual: number;
  parisprojection: number;
  parisactual: number;
};

type Props = {
  data: SportData[];
  height?: number;
};

const sportIconMap: Record<string, string> = {
  "Alpine Skiing": "ALP",
  "Biathlon": "BTH",
  "Bobsleigh": "BOB",
  "Cross-Country Skiing": "CCS",
  "Curling": "CUR",
  "Figure Skating": "FSK",
  "Freestyle Skiing": "FRS",
  "Ice Hockey": "IHO",
  "Luge": "LUG",
  "Nordic Combined": "NCB",
  "Snowboard": "SBD",
  "Ski Jumping": "SSK",
  "Skeleton": "SKT",
  "Ski Mountaineering": "SMT",
  "Speed Skating": "SSK",
  "Short Track Speed Skating": "SSK",
};

const getIconFile = (sportName: string) => {
  const code = sportIconMap[sportName];
  if (!code) return undefined;
  return new URL(`../../../assets/Sports Icons/black/${code}_black.png`, import.meta.url).href;
};

const buildChartOption = ( item: SportData,maxValue: number): echarts.EChartsOption => ({
  grid: { top: -5, bottom: 0, left: 0, right: 0, containLabel: false },
  xAxis: { type: "value", max: maxValue, show: false },
  yAxis: { type: "category", data: [""], show: false },
  series: [
    {
      name: "Cortina 2026",
      type: "bar",
      data: [item.parisprojection],
      barWidth: 35,
      itemStyle: { color: "#00DFEB" },
      z: 1,
    },

    {
      name: "Tokyo 2022",
      type: "bar",
      data: [item.tokyoactual],
      barWidth: 10,
      itemStyle: { color: "#FCC603" },
      barGap: "10%",
      z: 2,
    },
  ],
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(0,0,0,0.7)",
    textStyle: { color: "#fff", fontSize: 12 },
    borderRadius: 6,
    padding: 8,
    formatter: () => `
      <b>${item.sport}</b><br/>
      Beijing 2022: ${item.tokyoactual.toLocaleString()}<br/>
      Projection: ${item.parisprojection.toLocaleString()}<br/>
      Cortina 2026: ${item.parisactual.toLocaleString()}
    `,
  },
});

const EBarHorizontal: React.FC<Props> = ({ data, height = 500 }) => {
  const maxValue = Math.max(
    ...data.map((d) => Math.max(d.tokyoactual, d.parisprojection, d.parisactual))
  );

  return (
    <div className="sport-wrapper" style={{ minHeight: height }} >
      <div className="sport-grid">
        {data.map((item, i) => (
          <div key={i} className="sport-card">
            {/* Ícono */}
            <div className="sport-icon">
              <img
                src={getIconFile(item.sport)}
                alt={item.sport}
                onError={(e) => (e.currentTarget.style.opacity = "0.3")}
              />
            </div>

            {/* Nombre y gráfico */}
            <div className="sport-info">
              <h4>{item.sport.toUpperCase()}</h4>
              <ReactECharts
                option={buildChartOption(item, maxValue)}
                style={{ height: "50px", width: "100%" }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="sport-legend">
        <span><span className="circle blue"></span> Cortina 2026</span>
        <span><span className="circle sky"></span> Projection</span>
        <span><span className="circle yellow"></span> Beijing 2022</span>
      </div>
    </div>
  );
};

export default EBarHorizontal;
