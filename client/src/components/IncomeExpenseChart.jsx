import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatMoney } from "../lib/format.js";

export default function IncomeExpenseChart({ data }) {
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid stroke="#edf0ee" vertical={false} />
          <XAxis dataKey="month" />
          <YAxis
            tickFormatter={(value) =>
              value >= 1000 ? value / 1000 + "k" : value
            }
          />
          <Tooltip formatter={(value) => formatMoney(value)} />
          <Area dataKey="income" stroke="#31b47a" fill="#31b47a22" />
          <Area dataKey="expenses" stroke="#f0a352" fill="#f0a35222" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
