import React, { useState, useEffect } from 'react';
import { budgetService, categoryService } from '../services/api';
import { Plus, Target, AlertTriangle, CheckCircle } from 'lucide-react';

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ amount: '', categoryId: '', month: new Date().getMonth() + 1, year: new Date().getFullYear() });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [budRes, catRes] = await Promise.all([
        budgetService.getCurrent(),
        categoryService.getAll()
      ]);
      setBudgets(budRes.data.data);
      setCategories(catRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await budgetService.set(formData);
      setShowModal(false);
      fetchData();
    } catch (err) {
      alert('Error setting budget');
    }
  };

  const getProgress = (current, total) => {
    const percent = (current / total) * 100;
    return Math.min(percent, 100);
  };

  const getStatusColor = (current, total) => {
    const percent = (current / total) * 100;
    if (percent >= 100) return 'var(--danger)';
    if (percent >= 80) return '#f59e0b';
    return 'var(--success)';
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        <p style={{ color: 'var(--text-muted)' }}>Manage your monthly spending limits</p>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          <Plus size={20} /> Set Budget
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        {budgets.map((budget) => (
          <div key={budget.id} className="glass" style={{ padding: '25px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <h4 style={{ fontSize: '18px', fontWeight: '700' }}>{budget.categoryName}</h4>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Monthly Limit</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '18px', fontWeight: '700' }}>${budget.amount}</p>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Target</p>
              </div>
            </div>

            <div style={{ height: '10px', background: 'var(--card-dark)', borderRadius: '5px', overflow: 'hidden', marginBottom: '15px' }}>
              <div style={{ 
                height: '100%', 
                width: `${getProgress(budget.currentSpending, budget.amount)}%`, 
                background: getStatusColor(budget.currentSpending, budget.amount),
                transition: 'width 0.5s ease'
              }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '14px', fontWeight: '600' }}>
                Spent: <span style={{ color: getStatusColor(budget.currentSpending, budget.amount) }}>${budget.currentSpending}</span>
              </p>
              {budget.currentSpending >= budget.amount ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--danger)', fontSize: '12px' }}>
                  <AlertTriangle size={14} /> Exceeded
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--success)', fontSize: '12px' }}>
                  <CheckCircle size={14} /> On Track
                </div>
              )}
            </div>
          </div>
        ))}
        {budgets.length === 0 && !loading && (
          <div className="glass" style={{ gridColumn: '1 / -1', padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Target size={40} style={{ marginBottom: '15px', opacity: 0.5 }} />
            <p>No budgets set for this month. Set limits to stay on top of your finances!</p>
          </div>
        )}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass" style={{ width: '100%', maxWidth: '400px', padding: '30px' }}>
            <h3 style={{ marginBottom: '25px', fontSize: '20px', fontWeight: '700' }}>Set Monthly Budget</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label className="label">Amount ($)</label>
                <input type="number" className="input" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} required />
              </div>
              <div style={{ marginBottom: '25px' }}>
                <label className="label">Category</label>
                <select className="input" value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                  <option value="">Overall Monthly</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Budgets;
