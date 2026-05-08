import React, { useState, useEffect } from 'react';
import { expenseService, budgetService } from '../services/api';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { TrendingUp, CreditCard, Calendar, ArrowUpRight, ArrowDownRight, Target, AlertTriangle } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [stats, setStats] = useState({ totalExpenses: 0, monthlyTotal: 0, categoryBreakdown: {} });
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [statsRes, budRes] = await Promise.all([
        expenseService.getStats(),
        budgetService.getCurrent()
      ]);
      setStats(statsRes.data.data);
      setBudgets(budRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const chartData = {
    labels: Object.keys(stats.categoryBreakdown),
    datasets: [
      {
        data: Object.values(stats.categoryBreakdown),
        backgroundColor: [
          '#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ef4444'
        ],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: 'right',
        labels: { color: '#94a3b8', font: { family: 'Outfit' }, padding: 20 }
      },
    },
    maintainAspectRatio: false,
  };

  if (loading) return <div style={{ color: 'var(--text-muted)' }}>Loading stats...</div>;

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px', marginBottom: '40px' }}>
        <div className="glass" style={{ padding: '25px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <div style={{ padding: '10px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px' }}>
              <CreditCard color="var(--primary)" size={24} />
            </div>
            <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', fontSize: '14px' }}>
              <ArrowUpRight size={16} /> +12%
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '5px' }}>Total Expenses</p>
          <h3 style={{ fontSize: '28px', fontWeight: '700' }}>${stats.totalExpenses.toLocaleString()}</h3>
        </div>

        <div className="glass" style={{ padding: '25px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <div style={{ padding: '10px', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '12px' }}>
              <Calendar color="var(--secondary)" size={24} />
            </div>
            <span style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', fontSize: '14px' }}>
              <ArrowDownRight size={16} /> -5%
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '5px' }}>Monthly Total</p>
          <h3 style={{ fontSize: '28px', fontWeight: '700' }}>${stats.monthlyTotal.toLocaleString()}</h3>
        </div>

        <div className="glass" style={{ padding: '25px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <div style={{ padding: '10px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px' }}>
              <TrendingUp color="var(--success)" size={24} />
            </div>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '5px' }}>Transactions</p>
          <h3 style={{ fontSize: '28px', fontWeight: '700' }}>{Object.keys(stats.categoryBreakdown).length} Cats</h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '25px' }}>
        <div className="glass" style={{ padding: '30px' }}>
          <h4 style={{ marginBottom: '25px', fontSize: '18px', fontWeight: '600' }}>Category Breakdown</h4>
          <div style={{ height: '300px' }}>
            {Object.keys(stats.categoryBreakdown).length > 0 ? (
              <Pie data={chartData} options={chartOptions} />
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                No data available to display chart
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          <div className="glass" style={{ padding: '30px' }}>
            <h4 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Target size={20} color="var(--primary)" /> Budget Alerts
            </h4>
            {budgets.filter(b => b.currentSpending >= b.amount).length > 0 ? (
              <ul style={{ listStyle: 'none' }}>
                {budgets.filter(b => b.currentSpending >= b.amount).map(b => (
                  <li key={b.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--danger)', marginBottom: '10px', fontSize: '14px' }}>
                    <AlertTriangle size={16} /> {b.categoryName} budget exceeded!
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ fontSize: '14px', color: 'var(--success)' }}>All budgets are within limits! Keep it up.</p>
            )}
          </div>

          <div className="glass" style={{ padding: '30px' }}>
            <h4 style={{ marginBottom: '25px', fontSize: '18px', fontWeight: '600' }}>Quick Tip</h4>
            <div style={{ background: 'var(--card-dark)', padding: '20px', borderRadius: '15px' }}>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                "Budgeting isn't about limiting yourself—it's about making your money work for what you value most."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
