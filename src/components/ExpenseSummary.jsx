import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function ExpenseSummary({ expenses }) {
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  const categoryData = expenses.reduce((acc, expense) => {
    const existing = acc.find(item => item.name === expense.category);
    if (existing) {
      existing.value += expense.amount;
    } else {
      acc.push({ name: expense.category, value: expense.amount });
    }
    return acc;
  }, []);

  const COLORS = [
    '#22d3ee',
    '#38bdf8',
    '#8b5cf6', 
    '#ec4899', 
    '#f43f5e',
    '#34d399',
    '#fbbf24',
    '#fb7185',
  ];

  return (
    <div className="bg-slate-900/85 backdrop-blur-xl p-6 rounded-2xl shadow-2xl shadow-slate-950/40 border border-slate-800 flex flex-col h-full">
      <h2 className="text-lg font-bold text-slate-100 mb-4">Spending Summary</h2>
      
      <div className="mb-8 bg-slate-950/60 rounded-xl p-5 border border-slate-800">
        <p className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-1">Total Spent</p>
        <p className="text-4xl font-extrabold text-cyan-200 tracking-tight">
          ${total.toFixed(2)}
        </p>
      </div>

      {expenses.length > 0 ? (
        <div className="flex-1 min-h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => `$${value.toFixed(2)}`}
                contentStyle={{ borderRadius: '12px', border: '1px solid #1e293b', background: '#0f172a', color: '#e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.35)' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: '14px', color: '#cbd5e1' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
          <div className="w-32 h-32 rounded-full border-4 border-dashed border-slate-700 flex items-center justify-center mb-4">
            <span className="text-slate-300">No Data</span>
          </div>
          <p className="text-sm">Awaiting your entries</p>
        </div>
      )}
    </div>
  );
}