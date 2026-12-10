
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const data = [
  { month: 'Jan', income: 4500, expenses: 2200 },
  { month: 'Feb', income: 5200, expenses: 2800 },
  { month: 'Mar', income: 4800, expenses: 1900 },
  { month: 'Apr', income: 6500, expenses: 3100 },
  { month: 'May', income: 5800, expenses: 2500 },
  { month: 'Jun', income: 7500, expenses: 3200 },
];

function FinancialOverview() {
return (
    <div className="financial-overview">

      <div className="section-header">
        <div>
            <h2>Financial Overview</h2>
            <p>Income vs Expenses</p>
        </div>

        <span className="chart-period">Last 6 months</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
        <BarChart
            data={data}
            margin={{ top: 15, right: 10, left: 0, bottom: 5 }}
        >
            <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E8E4DB"
            />

            <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#7A827D', fontSize: 12 }}
            />

            <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#7A827D', fontSize: 12 }}
            />

            <Tooltip
            contentStyle={{
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
            }}
            />

            <Legend />

            <Bar
                dataKey="income"
                name="Income"
                fill="#16865B"
                radius={[6, 6, 0, 0]}
            />

            <Bar
                dataKey="expenses"
                name="Expenses"
                fill="#D97706"
                radius={[6, 6, 0, 0]}
            />

        </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default FinancialOverview;
