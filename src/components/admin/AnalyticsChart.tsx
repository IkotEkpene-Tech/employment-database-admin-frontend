import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface AnalyticsChartProps {
  data: { name: string; value: number }[];
  title: string;
  type: "bar" | "pie";
}

const COLORS = [
  "hsl(155, 100%, 17%)",
  "hsl(27, 82%, 50%)",
  "hsl(155, 40%, 40%)",
  "hsl(27, 60%, 65%)",
  "hsl(155, 20%, 60%)",
  "hsl(27, 40%, 75%)",
  "hsl(155, 60%, 30%)",
  "hsl(27, 90%, 55%)",
  "hsl(155, 30%, 50%)",
  "hsl(200, 40%, 50%)",
];

const AnalyticsChart = ({ data, title, type }: AnalyticsChartProps) => {
  return (
    <div className="bg-card rounded-lg border p-5 animate-fade-in">
      <h3 className="font-display text-lg font-semibold mb-4">{title}</h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          {type === "bar" ? (
            <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(155, 15%, 88%)" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-35} textAnchor="end" interval={0} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(155, 15%, 88%)", fontSize: "13px" }} />
              <Bar dataKey="value" fill="hsl(155, 100%, 17%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`} labelLine={{ stroke: "hsl(155, 10%, 60%)" }} fontSize={11}>
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(155, 15%, 88%)", fontSize: "13px" }} />
              <Legend />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;
