import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

function Dashboard({ token }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/api/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(response.data);
      } catch (err) {
        setError('Failed to fetch stats');
      }
    };
    if (token) fetchStats();
  }, [token]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!stats) return <div className="text-center mt-5"><div className="spinner-border"></div></div>;

  const pieData = {
    labels: ['Completed Todos', 'Pending Todos'],
    datasets: [
      {
        data: [stats.completed_todos, stats.total_todos - stats.completed_todos],
        backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 99, 132, 0.6)'],
      },
    ],
  };

  const barData = {
    labels: ['Users', 'Total Todos'],
    datasets: [
      {
        label: 'Platform Overview',
        data: [stats.total_users, stats.total_todos],
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
    ],
  };

  return (
    <div className="container mt-4">
      <h2>Analytics Dashboard</h2>
      <div className="row mt-4">
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-header">Todo Completion Ratio</div>
            <div className="card-body d-flex justify-content-center">
              <div style={{ width: '300px' }}>
                <Pie data={pieData} />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card h-100">
            <div className="card-header">Platform Stats</div>
            <div className="card-body">
              <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} height={300} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
