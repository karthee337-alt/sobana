import React from 'react';
import '../styles/UserChart.css';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const UserChart = ({ users = [] }) => {

  const chartData = users.map((user) => ({
    name: user.name,
    activity: user.id * 10
  }));

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];

  return (
    <div className="chart-wrapper">

      {/* Bar Chart */}
      <div className="chart-container">

        <h2>User Activity Bar Chart</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="activity" fill="#8884d8" />

          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* Pie Chart */}
      <div className="chart-container">

        <h2>User Activity Pie Chart</h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>

            <Pie
              data={chartData}
              dataKey="activity"
              nameKey="name"
              outerRadius={100}
              label
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default UserChart;