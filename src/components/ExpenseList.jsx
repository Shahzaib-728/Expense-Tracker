import { Pencil, Trash2, Tag, Calendar, Receipt } from 'lucide-react';

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-slate-900/85 backdrop-blur-xl rounded-2xl shadow-2xl shadow-slate-950/40 border border-slate-800 p-12 text-center flex flex-col items-center justify-center">
        <div className="bg-cyan-500/10 p-4 rounded-full mb-4 border border-cyan-400/10">
          <Receipt className="w-8 h-8 text-cyan-300" />
        </div>
        <h3 className="text-lg font-semibold text-slate-100">No transactions yet</h3>
        <p className="text-slate-400 mt-1 max-w-sm">Your expense history is clean. Add a new expense above to start tracking your spending.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
        Recent Transactions
        <span className="bg-cyan-500/10 text-cyan-200 text-xs py-1 px-3 rounded-full font-medium border border-cyan-400/10">
          {expenses.length} entries
        </span>
      </h2>

      <div className="bg-slate-900/85 backdrop-blur-xl rounded-2xl shadow-2xl shadow-slate-950/40 border border-slate-800 overflow-hidden">
        <div className="divide-y divide-slate-800">
          {expenses.map((expense) => (
            <div 
              key={expense.id} 
              className="p-4 sm:p-5 hover:bg-white/5 transition-colors group flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              {/* Left Side: Details */}
              <div className="flex items-start gap-4 flex-1">
                <div className="mt-1 hidden sm:block">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                    <Tag className="w-4 h-4 text-slate-300" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-slate-100">{expense.title}</h3>
                  {expense.notes && (
                    <p className="text-sm text-slate-400 mt-0.5 line-clamp-1">{expense.notes}</p>
                  )}
                  
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-200 border border-cyan-400/10">
                      {expense.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Side: Amount & Actions */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-0 pt-4 sm:pt-0 border-slate-800">
                <span className="text-lg font-bold text-slate-100">
                  ${expense.amount.toFixed(2)}
                </span>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => onEdit(expense)}
                    className="p-2 text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg transition-all"
                    title="Edit"
                  >
                    <Pencil size={18} />
                  </button>
                  <button 
                    onClick={() => onDelete(expense.id)}
                    className="p-2 text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-all"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}