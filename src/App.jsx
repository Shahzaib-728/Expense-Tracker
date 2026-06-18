import { useState, useEffect } from 'react';
import { Wallet } from 'lucide-react'; 
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSummary from './components/ExpenseSummary';
import { loadExpenses, saveExpenses } from './utils/storage';

export default function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses());
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const handleSaveExpense = (expenseData) => {
    if (editingExpense) {
      setExpenses(expenses.map(e => e.id === expenseData.id ? expenseData : e));
      setEditingExpense(null);
    } else {
      setExpenses([expenseData, ...expenses]);
    }
  };

  const handleDeleteExpense = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setExpenses(expenses.filter(e => e.id !== id));
      if (editingExpense?.id === id) setEditingExpense(null);
    }
  };

  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-br from-cyan-500/20 via-sky-500/10 to-violet-500/15 -z-10 blur-3xl"></div>
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.14),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.12),_transparent_28%),linear-gradient(180deg,#040816_0%,#07111f_45%,#0f172a_100%)]"></div>

      <div className="max-w-6xl mx-auto space-y-8 mt-4">
        
        <header className="flex items-center  justify-between text-white mb-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 shadow-lg shadow-cyan-950/20">
                <Wallet className="w-8 h-8 text-cyan-200" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">ExpenseFlow</h1>
            </div>
            <p className="text-white mt-2 text-sm md:text-base font-medium opacity-90">
              Innovate and track your finances
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ExpenseForm 
              onSave={handleSaveExpense} 
              editingExpense={editingExpense}
              onCancelEdit={() => setEditingExpense(null)}
            />
          </div>
          <div className="lg:col-span-1">
            <ExpenseSummary expenses={expenses} />
          </div>
        </div>

        <div className="pb-12">
          <ExpenseList 
            expenses={sortedExpenses} 
            onEdit={setEditingExpense}
            onDelete={handleDeleteExpense}
          />
        </div>

      </div>
    </div>
  );
}