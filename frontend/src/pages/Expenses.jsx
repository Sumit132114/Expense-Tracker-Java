import React, { useState, useEffect } from 'react';
import { expenseService, categoryService } from '../services/api';
import { Plus, Trash2, Edit2, X, Download } from 'lucide-react';

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ title: '', amount: '', categoryId: '', date: new Date().toISOString().split('T')[0], description: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [expRes, catRes] = await Promise.all([
        expenseService.getAll(),
        categoryService.getAll()
      ]);
      setExpenses(expRes.data.data.content);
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
      if (editingId) {
        await expenseService.update(editingId, formData);
      } else {
        await expenseService.create(formData);
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ title: '', amount: '', categoryId: '', date: new Date().toISOString().split('T')[0], description: '' });
      fetchData();
    } catch (err) {
      alert('Error saving expense');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this?')) {
      try {
        await expenseService.delete(id);
        fetchData();
      } catch (err) {
        alert('Error deleting');
      }
    }
  };

  const handleEdit = (exp) => {
    setEditingId(exp.id);
    setFormData({ title: exp.title, amount: exp.amount, categoryId: exp.categoryId, date: exp.date, description: exp.description });
    setShowModal(true);
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Title', 'Amount', 'Date', 'Category', 'Description'];
    const rows = expenses.map(e => [e.id, e.title, e.amount, e.date, e.categoryName, e.description]);
    const csvContent = [headers, ...rows].map(e => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'expenses.csv';
    link.click();
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        <button onClick={exportToCSV} className="btn btn-outline">
          <Download size={20} /> Export CSV
        </button>
        <button onClick={() => { setShowModal(true); setEditingId(null); }} className="btn btn-primary">
          <Plus size={20} /> Add Expense
        </button>
      </div>

      <div className="glass" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(255, 255, 255, 0.02)', borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '20px' }}>Date</th>
              <th style={{ padding: '20px' }}>Title</th>
              <th style={{ padding: '20px' }}>Category</th>
              <th style={{ padding: '20px' }}>Amount</th>
              <th style={{ padding: '20px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((exp) => (
              <tr key={exp.id} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background 0.3s' }}>
                <td style={{ padding: '20px', color: 'var(--text-muted)' }}>{exp.date}</td>
                <td style={{ padding: '20px', fontWeight: '600' }}>{exp.title}</td>
                <td style={{ padding: '20px' }}>
                  <span style={{ background: 'var(--card-dark)', padding: '5px 12px', borderRadius: '8px', fontSize: '12px' }}>{exp.categoryName}</span>
                </td>
                <td style={{ padding: '20px', color: 'var(--secondary)', fontWeight: '700' }}>${exp.amount}</td>
                <td style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => handleEdit(exp)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(exp.id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {expenses.length === 0 && !loading && (
              <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No expenses found. Start by adding one!</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass" style={{ width: '100%', maxWidth: '500px', padding: '30px', position: 'relative' }}>
            <button onClick={() => setShowModal(false)} style={{ position: 'absolute', right: '20px', top: '20px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={24} /></button>
            <h3 style={{ marginBottom: '25px', fontSize: '20px', fontWeight: '700' }}>{editingId ? 'Edit Expense' : 'Add New Expense'}</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label className="label">Title</label>
                <input type="text" className="input" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                <div>
                  <label className="label">Amount</label>
                  <input type="number" className="input" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} required />
                </div>
                <div>
                  <label className="label">Date</label>
                  <input type="date" className="input" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
                </div>
              </div>
              <div style={{ marginBottom: '25px' }}>
                <label className="label">Category</label>
                <select className="input" value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})} required>
                  <option value="">Select Category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                {editingId ? 'Update Expense' : 'Save Expense'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Expenses;
