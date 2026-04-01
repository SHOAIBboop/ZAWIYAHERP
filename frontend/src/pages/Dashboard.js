import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="row1">
        <div className="card">
          <h3>Total Students</h3>
          <p>123</p>
        </div>
        <div className="card">
          <h3>Total Staff</h3>
          <p>45</p>
        </div>
        <div className="card">
          <h3>Total Donors</h3>
          <p>67</p>
        </div>
        <div className="card">
          <h3>Monthly Expenses</h3>
          <p>$12,345</p>
        </div>
      </div>
      <div className="chart">
        <h3>Income vs Expense (Last 12 months)</h3>
        {/* Chart component will go here */}
      </div>
      <div className="chart">
        <h3>Donations by Month / Trend</h3>
        {/* Chart component will go here */}
      </div>
      <div className="feed">
        <h3>Recent Activity</h3>
        {/* Activity feed component will go here */}
      </div>
    </div>
  );
};

export default Dashboard;
