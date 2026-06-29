import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Bot, CircleDollarSign, Sparkles, Upload, Wallet } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

const spendingData = [
  { name: 'Jan', value: 1800 },
  { name: 'Feb', value: 2100 },
  { name: 'Mar', value: 1950 },
  { name: 'Apr', value: 2250 },
  { name: 'May', value: 2400 },
  { name: 'Jun', value: 2600 },
];

const categoryData = [
  { name: 'Food', value: 32, color: '#22c55e' },
  { name: 'Transport', value: 18, color: '#3b82f6' },
  { name: 'Utilities', value: 15, color: '#f59e0b' },
  { name: 'Entertainment', value: 12, color: '#8b5cf6' },
  { name: 'Health', value: 10, color: '#ef4444' },
  { name: 'Other', value: 13, color: '#14b8a6' },
];

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.1),_transparent_35%),linear-gradient(135deg,#020617_0%,#0f172a_100%)] text-slate-100">
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                <Sparkles size={16} /> AI-powered finance copilot
              </div>
              <h1 className="text-3xl font-semibold sm:text-4xl">Personal Finance AI Assistant</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                Upload statements, discover spending patterns, and get smart guidance from your personal finance dashboard.
              </p>
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-400">
              <Upload size={18} /> Upload bank statement
            </button>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Net balance</p>
                <p className="mt-2 text-3xl font-semibold">$24,380</p>
              </div>
              <div className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-400">
                <Wallet size={24} />
              </div>
            </div>
            <div className="mt-6 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={spendingData}>
                  <CartesianGrid stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-sky-500/15 p-3 text-sky-400"><BarChart3 size={20} /></div>
                <div>
                  <p className="text-sm text-slate-400">Budget health</p>
                  <p className="text-xl font-semibold">82% on track</p>
                </div>
              </div>
              <div className="mt-4 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryData} dataKey="value" innerRadius={48} outerRadius={72} paddingAngle={2}>
                      {categoryData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-violet-500/15 p-3 text-violet-400"><Bot size={20} /></div>
                <div>
                  <p className="text-sm text-slate-400">AI insight</p>
                  <p className="text-xl font-semibold">Reduce dining out</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-300">Your restaurant spend is 18% above last month. A $120 cap this week could keep you aligned with your goals.</p>
              <button className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-300">Ask the assistant <ArrowUpRight size={16} /></button>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Recent transactions</p>
                <p className="text-xl font-semibold">Auto-parsed and categorized</p>
              </div>
              <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">Live</div>
            </div>
            <div className="mt-6 space-y-3">
              {[
                { name: 'Whole Foods', amount: '-$78.20', category: 'Food' },
                { name: 'Metro Card', amount: '-$24.00', category: 'Transport' },
                { name: 'Salary', amount: '+$3,200.00', category: 'Income' },
              ].map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-slate-400">{item.category}</p>
                  </div>
                  <div className="text-sm font-semibold text-slate-100">{item.amount}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-amber-500/15 p-3 text-amber-400"><CircleDollarSign size={20} /></div>
              <div>
                <p className="text-sm text-slate-400">Suggested next actions</p>
                <p className="text-xl font-semibold">Stay ahead of cash flow</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li className="rounded-2xl border border-white/10 bg-slate-800/70 p-3">Set a $300 monthly limit for entertainment.</li>
              <li className="rounded-2xl border border-white/10 bg-slate-800/70 p-3">Enable Plaid or Teller for automatic statement imports.</li>
              <li className="rounded-2xl border border-white/10 bg-slate-800/70 p-3">Review July forecasts for utilities and groceries.</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
