
import { useMemo } from 'react';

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

import { useTransactions } from '../context/TransactionContext';
import './Financialoverview.css';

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

            if (Number.isNaN(date.getTime())) return;

            const monthIndex = date.getMonth();

            if (transaction.type === 'income') {
                monthlyData[monthIndex].income += Number(transaction.amount || 0);
            } else if (transaction.type === 'expense') {
                monthlyData[monthIndex].expenses += Number(transaction.amount || 0);
            }
        });

        return monthlyData;
    }, [transactions]);

    return (
        <div className="financial-overview">

            <div className="section-header">
                <div>
                    <h2>Financial Overview</h2>
                    <p>Track your income and expenses throughout the year</p>
                </div>

                <span className="chart-period">This year</span>
            </div>

            <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 20, right: 15, left: 0, bottom: 5 }}
                        barGap={8}
                    >
                        <CartesianGrid
                            strokeDasharray="3 5"
                            vertical={false}
                            stroke="#354238"
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#A5AEA5', fontSize: 12 }}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#A5AEA5', fontSize: 12 }}
                            tickFormatter={(value) => `${value}`}
                        />

                        <Tooltip
                            cursor={{ fill: 'rgba(213,177,102,0.06)' }}
                            contentStyle={{
                                background: '#202a22',
                                border: '1px solid #465344',
                                borderRadius: '12px',
                                color: '#F5F0E6',
                                boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
                            }}
                            formatter={(value) => [
                                `${Number(value).toFixed(2)} DH`
                            ]}
                            labelStyle={{
                                color: '#D8B56D',
                                fontWeight: 700,
                                marginBottom: 8
                            }}
                        />

                        <Legend
                            wrapperStyle={{
                                color: '#D8D5C9',
                                fontSize: '13px',
                                paddingTop: '15px'
                            }}
                        />

                        <Bar
                            dataKey="income"
                            name="Income"
                            fill="#36B982"
                            radius={[6, 6, 0, 0]}
                            maxBarSize={32}
                        />

                        <Bar
                            dataKey="expenses"
                            name="Expenses"
                            fill="#D8B56D"
                            radius={[6, 6, 0, 0]}
                            maxBarSize={32}
                        />

                    </BarChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}

export default FinancialOverview;
