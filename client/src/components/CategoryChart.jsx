import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import PanelHeading from "./PanelHeading.jsx";
import { CHART_COLORS, formatMoney } from "../lib/format.js";

export default function CategoryChart({ data }) {
  return (
    <div className="panel">
      <PanelHeading
        title="Spending by category"
        subtitle="Where your money went"
      />
      {data.length > 0 ? (
        <>
          <div className="donut">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={78}
                >
                  {data.map((category, index) => (
                    <Cell
                      key={category.name}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatMoney(value)} />
              </PieChart>
            </ResponsiveContainer>
            <b>
              {formatMoney(
                data.reduce((sum, category) => sum + category.value, 0),
              )}
            </b>
          </div>
          <div className="catlist">
            {data.slice(0, 5).map((category, index) => (
              <span key={category.name}>
                <i
                  style={{
                    background: CHART_COLORS[index % CHART_COLORS.length],
                  }}
                />
                {category.name}
                <b>{formatMoney(category.value)}</b>
              </span>
            ))}
          </div>
        </>
      ) : (
        <p className="empty">Add an expense to see categories.</p>
      )}
    </div>
  );
}
