import { useState, useEffect } from 'react';
import { Plus, Save, X } from 'lucide-react';

const CATEGORIES = ['Food', 'Utilities', 'Transport', 'Entertainment', 'Shopping', 'Other'];

export default function ExpenseForm({ onSave, editingExpense, onCancelEdit }) {
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    amount: '',
    category: CATEGORIES[0],
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  useEffect(() => {
    if (editingExpense) {
      setFormData(editingExpense);
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: formData.id || crypto.randomUUID(),
      amount: parseFloat(formData.amount)
    });
    
    setFormData({
      id: '',
      title: '',
      amount: '',
      category: CATEGORIES[0],
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const inputStyles = "w-full px-4 py-2.5 bg-slate-900/80 border border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:bg-slate-900 transition-all outline-none text-slate-100 placeholder:text-slate-400 font-medium shadow-sm shadow-slate-950/20";

  return (
    <div className="bg-slate-900/85 backdrop-blur-xl p-6 md:p-8 rounded-2xl shadow-2xl shadow-slate-950/40 border border-slate-800">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          {editingExpense ? (
            <><Save className="w-5 h-5 text-cyan-400" /> Edit Expense</>
          ) : (
            <><Plus className="w-5 h-5 text-cyan-400" /> Add New Expense</>
          )}
        </h2>
        {editingExpense && (
          <button onClick={onCancelEdit} className="text-slate-400 hover:text-slate-200 transition-colors">
            <X size={20} />
          </button>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-300">Title</label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Dinner with friends"
              className={inputStyles}
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-300">Amount ($)</label>
            <input
              type="number"
              name="amount"
              required
              min="0.01"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              className={inputStyles}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-300">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`${inputStyles} appearance-none`}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-slate-300">Date</label>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-bold text-slate-300">Notes (Optional)</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="2"
            placeholder="Add any extra details here..."
            className={`${inputStyles} resize-none`}
          ></textarea>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-cyan-950/30 hover:shadow-cyan-950/40 flex items-center justify-center gap-2"
          >
            {editingExpense ? 'Update Expense' : 'Save Expense'}
          </button>
          
          {editingExpense && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold py-3 px-4 rounded-xl transition-all border border-slate-700"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}