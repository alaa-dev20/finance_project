import { useMemo } from 'react';
import {BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,Legend,ResponsiveContainer} from 'recharts';

import { useTransactions } from '../context/TransactionContext';

function FinancialOverview() {
  const { transactions } = useTransactions();

  const data = useMemo(() => {
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    const monthlyData = months.map((month, index) => ({
      month,
      monthIndex: index,
      income: 0,
      expenses: 0
    }));

    transactions.forEach(transaction => {
      const date = new Date(transaction.date + 'T00:00:00');
      const monthIndex = date.getMonth();

      if (Number.isNaN(date.getTime())) return;

      if (transaction.type === 'income') {
        monthlyData[monthIndex].income += Number(transaction.amount);
      } else if (transaction.type === 'expense') {
        monthlyData[monthIndex].expenses += Number(transaction.amount);
      }
    });

    return monthlyData;
  }, [transactions]);

  return (
    <div className="financial-overview">

      <div className="section-header">
        <div>
          <h2>Financial Overview</h2>
          <p>Income vs Expenses</p>
        </div>

        <span className="chart-period">This year</span>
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
