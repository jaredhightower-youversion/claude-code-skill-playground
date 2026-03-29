import { createFileRoute } from '@tanstack/react-router'
import * as React from 'react'

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
})

// ─── Mock Data ────────────────────────────────────────────────────────────────

const monthlyRevenue = [
  { month: 'Jan', revenue: 42000, expenses: 28000, profit: 14000 },
  { month: 'Feb', revenue: 51000, expenses: 31000, profit: 20000 },
  { month: 'Mar', revenue: 47000, expenses: 29500, profit: 17500 },
  { month: 'Apr', revenue: 63000, expenses: 34000, profit: 29000 },
  { month: 'May', revenue: 58000, expenses: 32000, profit: 26000 },
  { month: 'Jun', revenue: 71000, expenses: 38000, profit: 33000 },
  { month: 'Jul', revenue: 68000, expenses: 36500, profit: 31500 },
  { month: 'Aug', revenue: 79000, expenses: 41000, profit: 38000 },
  { month: 'Sep', revenue: 85000, expenses: 44000, profit: 41000 },
  { month: 'Oct', revenue: 92000, expenses: 47000, profit: 45000 },
  { month: 'Nov', revenue: 88000, expenses: 45500, profit: 42500 },
  { month: 'Dec', revenue: 104000, expenses: 52000, profit: 52000 },
]

const categoryData = [
  { category: 'Electronics', sales: 124500, units: 892, growth: 12.4 },
  { category: 'Clothing', sales: 87300, units: 2341, growth: 7.8 },
  { category: 'Home & Garden', sales: 63200, units: 1205, growth: -2.1 },
  { category: 'Sports', sales: 54800, units: 987, growth: 18.6 },
  { category: 'Books', sales: 32100, units: 4512, growth: -5.3 },
  { category: 'Toys', sales: 28900, units: 1876, growth: 22.1 },
  { category: 'Beauty', sales: 41600, units: 3201, growth: 9.7 },
]

const topCustomers = [
  { id: 1, name: 'Acme Corp', email: 'billing@acme.com', region: 'North', orders: 142, totalSpend: 89400, ltv: 214000, status: 'Active', tier: 'Platinum' },
  { id: 2, name: 'Globex Industries', email: 'accounts@globex.io', region: 'West', orders: 98, totalSpend: 67200, ltv: 189000, status: 'Active', tier: 'Platinum' },
  { id: 3, name: 'Initech LLC', email: 'finance@initech.com', region: 'East', orders: 87, totalSpend: 54800, ltv: 132000, status: 'Active', tier: 'Gold' },
  { id: 4, name: 'Umbrella Co', email: 'ar@umbrella.net', region: 'South', orders: 76, totalSpend: 48300, ltv: 98000, status: 'At Risk', tier: 'Gold' },
  { id: 5, name: 'Soylent Corp', email: 'invoices@soylent.com', region: 'West', orders: 65, totalSpend: 41700, ltv: 87500, status: 'Active', tier: 'Gold' },
  { id: 6, name: 'Massive Dynamic', email: 'pay@massdyn.com', region: 'North', orders: 59, totalSpend: 38900, ltv: 76200, status: 'Active', tier: 'Silver' },
  { id: 7, name: 'Vandelay Industries', email: 'vandelay@vi.com', region: 'East', orders: 54, totalSpend: 34100, ltv: 68000, status: 'Churned', tier: 'Silver' },
  { id: 8, name: 'Prestige Worldwide', email: 'billing@prestige.com', region: 'South', orders: 48, totalSpend: 30700, ltv: 61500, status: 'Active', tier: 'Silver' },
  { id: 9, name: 'Stay Puft Inc', email: 'finance@staypuft.com', region: 'West', orders: 43, totalSpend: 27600, ltv: 55000, status: 'Active', tier: 'Silver' },
  { id: 10, name: 'Dunder Mifflin', email: 'accounting@dm.com', region: 'East', orders: 38, totalSpend: 24200, ltv: 48400, status: 'Active', tier: 'Bronze' },
  { id: 11, name: 'Pied Piper', email: 'finance@piedpiper.io', region: 'West', orders: 35, totalSpend: 22400, ltv: 44800, status: 'Active', tier: 'Bronze' },
  { id: 12, name: 'Hooli', email: 'ar@hooli.xyz', region: 'West', orders: 31, totalSpend: 19800, ltv: 39600, status: 'At Risk', tier: 'Bronze' },
  { id: 13, name: 'Bluth Company', email: 'billing@bluth.com', region: 'South', orders: 28, totalSpend: 17900, ltv: 35800, status: 'Active', tier: 'Bronze' },
  { id: 14, name: 'Paper Street Soap', email: 'orders@pss.com', region: 'North', orders: 25, totalSpend: 16000, ltv: 32000, status: 'New', tier: 'Bronze' },
  { id: 15, name: 'Cyberdyne Systems', email: 'procurement@cyberdyne.net', region: 'West', orders: 22, totalSpend: 14100, ltv: 28200, status: 'Active', tier: 'Bronze' },
  { id: 16, name: 'Wonka Industries', email: 'finance@wonka.com', region: 'East', orders: 19, totalSpend: 12200, ltv: 24400, status: 'Active', tier: 'Bronze' },
  { id: 17, name: 'Stark Industries', email: 'billing@stark.io', region: 'North', orders: 17, totalSpend: 10900, ltv: 21800, status: 'New', tier: 'Bronze' },
  { id: 18, name: 'Wayne Enterprises', email: 'accounts@wayne.com', region: 'East', orders: 14, totalSpend: 9000, ltv: 18000, status: 'New', tier: 'Bronze' },
  { id: 19, name: 'Oscorp', email: 'ar@oscorp.com', region: 'North', orders: 12, totalSpend: 7700, ltv: 15400, status: 'At Risk', tier: 'Bronze' },
  { id: 20, name: 'Aperture Science', email: 'billing@aperture.com', region: 'West', orders: 10, totalSpend: 6400, ltv: 12800, status: 'Churned', tier: 'Bronze' },
]

const trafficSources = [
  { source: 'Organic Search', sessions: 48320, conversions: 2140, rate: 4.43, revenue: 182000 },
  { source: 'Paid Search', sessions: 31200, conversions: 1980, rate: 6.35, revenue: 148500 },
  { source: 'Social Media', sessions: 22800, conversions: 890, rate: 3.90, revenue: 67200 },
  { source: 'Email', sessions: 18400, conversions: 1240, rate: 6.74, revenue: 93600 },
  { source: 'Direct', sessions: 15600, conversions: 720, rate: 4.62, revenue: 54400 },
  { source: 'Referral', sessions: 9800, conversions: 380, rate: 3.88, revenue: 28700 },
  { source: 'Affiliates', sessions: 6400, conversions: 290, rate: 4.53, revenue: 21900 },
]

const recentEvents = [
  { time: '2 min ago', event: 'New order #10847', user: 'Acme Corp', value: '$2,340', type: 'order' },
  { time: '8 min ago', event: 'Refund processed #10821', user: 'Umbrella Co', value: '-$450', type: 'refund' },
  { time: '15 min ago', event: 'New customer signup', user: 'Kramerica LLC', value: '—', type: 'signup' },
  { time: '23 min ago', event: 'New order #10846', user: 'Globex Industries', value: '$1,890', type: 'order' },
  { time: '31 min ago', event: 'Payment failed #10844', user: 'Hooli', value: '$3,200', type: 'error' },
  { time: '45 min ago', event: 'New order #10845', user: 'Initech LLC', value: '$780', type: 'order' },
  { time: '1 hr ago', event: 'Subscription upgraded', user: 'Massive Dynamic', value: '+$120/mo', type: 'upgrade' },
  { time: '1 hr ago', event: 'New order #10844', user: 'Stay Puft Inc', value: '$4,560', type: 'order' },
]

// ─── Helper Components ────────────────────────────────────────────────────────

function StatCard({
  label, value, sub, isHero = false,
}: { label: string; value: string; sub: string; isHero?: boolean }) {
  return (
    <div className={`bg-white rounded-xl border p-5 shadow-sm ${isHero ? 'border-indigo-200 ring-1 ring-indigo-100' : 'border-gray-200'}`}>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
      <p className={`text-3xl font-bold mt-1 ${isHero ? 'text-indigo-600' : 'text-gray-800'}`}>{value}</p>
      <p className="text-xs text-gray-400 mt-1">{sub}</p>
    </div>
  )
}

type ActiveMetric = 'revenue' | 'expenses' | 'profit'

function LineChart({ data, activeMetric }: { data: typeof monthlyRevenue; activeMetric: ActiveMetric }) {
  const W = 600, H = 200
  const PAD = { top: 16, right: 72, bottom: 32, left: 56 }
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom

  const maxVal = Math.max(...data.map(d => d.revenue))

  const x = (i: number) => PAD.left + (i / (data.length - 1)) * innerW
  const y = (v: number) => PAD.top + innerH - (v / maxVal) * innerH

  const revPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(d.revenue)}`).join(' ')
  const expPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(d.expenses)}`).join(' ')
  const profPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(d.profit)}`).join(' ')

  const ticks = [0, 25000, 50000, 75000, 100000]

  const isActive = (metric: ActiveMetric) => activeMetric === metric
  const lineOpacity = (metric: ActiveMetric) => isActive(metric) ? '1' : '0.15'

  const lastIdx = data.length - 1

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {ticks.map(t => (
        <g key={t}>
          <line x1={PAD.left} y1={y(t)} x2={PAD.left + innerW} y2={y(t)} stroke="#f0f0f0" strokeWidth="1" />
          <text x={PAD.left - 6} y={y(t) + 4} textAnchor="end" fontSize="10" fill="#aaa">
            {t >= 1000 ? `${t / 1000}k` : t}
          </text>
        </g>
      ))}
      {data.map((d, i) => (
        <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="10" fill="#aaa">{d.month}</text>
      ))}

      {/* Expense line */}
      <path d={expPath} fill="none" stroke="#f87171" strokeWidth="2" strokeDasharray="4 2"
        strokeLinejoin="round" opacity={lineOpacity('expenses')} />
      {isActive('expenses') && (
        <text x={x(lastIdx) + 6} y={y(data[lastIdx].expenses) + 4} fontSize="10" fill="#f87171" fontWeight="600">Expenses</text>
      )}

      {/* Profit line */}
      <path d={profPath} fill="none" stroke="#34d399" strokeWidth="2"
        strokeLinejoin="round" opacity={lineOpacity('profit')} />
      {isActive('profit') && (
        <text x={x(lastIdx) + 6} y={y(data[lastIdx].profit) + 4} fontSize="10" fill="#34d399" fontWeight="600">Profit</text>
      )}

      {/* Revenue line — default / primary */}
      <path d={revPath} fill="none" stroke="#6366f1" strokeWidth="2.5"
        strokeLinejoin="round" opacity={lineOpacity('revenue')} />
      {isActive('revenue') && data.map((d, i) => (
        <circle key={i} cx={x(i)} cy={y(d.revenue)} r="3" fill="#6366f1" opacity="0.8" />
      ))}
      {isActive('revenue') && (
        <text x={x(lastIdx) + 6} y={y(data[lastIdx].revenue) + 4} fontSize="10" fill="#6366f1" fontWeight="600">Revenue</text>
      )}
    </svg>
  )
}

function BarChart({ data }: { data: typeof categoryData }) {
  const W = 600, H = 220, PAD = { top: 16, right: 16, bottom: 48, left: 56 }
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom

  const maxVal = Math.max(...data.map(d => d.sales))
  const barW = (innerW / data.length) * 0.6
  const gap = innerW / data.length

  const yTicks = [0, 30000, 60000, 90000, 120000]

  // Color encodes growth direction: strong growth = indigo, decline = rose, neutral = gray
  const barColor = (growth: number) => {
    if (growth >= 15) return '#6366f1' // star performers
    if (growth > 0) return '#a5b4fc'  // growing
    return '#fca5a5'                   // declining
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {yTicks.map(t => {
        const yPos = PAD.top + innerH - (t / maxVal) * innerH
        return (
          <g key={t}>
            <line x1={PAD.left} y1={yPos} x2={PAD.left + innerW} y2={yPos} stroke="#f0f0f0" strokeWidth="1" />
            <text x={PAD.left - 6} y={yPos + 4} textAnchor="end" fontSize="10" fill="#aaa">
              {t >= 1000 ? `${t / 1000}k` : t}
            </text>
          </g>
        )
      })}
      {data.map((d, i) => {
        const barH = (d.sales / maxVal) * innerH
        const xPos = PAD.left + i * gap + (gap - barW) / 2
        const yPos = PAD.top + innerH - barH
        return (
          <g key={i}>
            <rect x={xPos} y={yPos} width={barW} height={barH} fill={barColor(d.growth)} rx="3" />
            <text x={xPos + barW / 2} y={H - 28} textAnchor="middle" fontSize="9" fill="#666">
              {d.category.split(' ')[0]}
            </text>
            <text x={xPos + barW / 2} y={H - 18} textAnchor="middle" fontSize="9" fill="#aaa">
              {d.category.split(' ').slice(1).join(' ')}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// Horizontal bar replaces donut — easier to compare proportions across sources
function TrafficHBar({ data }: { data: typeof trafficSources }) {
  const totalSessions = data.reduce((s, d) => s + d.sessions, 0)
  const maxSessions = data[0].sessions
  const bestConverter = data.reduce((a, b) => a.rate > b.rate ? a : b)

  return (
    <div className="space-y-3">
      {data.map(d => {
        const isBest = d.source === bestConverter.source
        return (
          <div key={d.source}>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className={isBest ? 'font-semibold text-indigo-700' : 'text-gray-600'}>
                {d.source}
                {isBest && <span className="ml-1.5 text-indigo-400 font-normal">best converter</span>}
              </span>
              <span className="text-gray-500 tabular-nums">
                {((d.sessions / totalSessions) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all ${isBest ? 'bg-indigo-500' : 'bg-indigo-300'}`}
                style={{ width: `${(d.sessions / maxSessions) * 100}%` }}
              />
            </div>
          </div>
        )
      })}
      <p className="text-xs text-gray-400 pt-1">
        {totalSessions.toLocaleString()} total sessions
      </p>
    </div>
  )
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

function Dashboard() {
  const [activeMetric, setActiveMetric] = React.useState<ActiveMetric>('revenue')
  const [customerFilter, setCustomerFilter] = React.useState<'All' | 'Active' | 'At Risk' | 'Churned' | 'New'>('All')
  const [sortCol, setSortCol] = React.useState<'orders' | 'totalSpend' | 'ltv'>('totalSpend')
  const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('desc')

  const totalRevenue = monthlyRevenue.reduce((s, d) => s + d.revenue, 0)
  const totalProfit = monthlyRevenue.reduce((s, d) => s + d.profit, 0)
  const totalOrders = topCustomers.reduce((s, c) => s + c.orders, 0)
  const avgOrderValue = totalRevenue / totalOrders

  const atRiskCustomers = topCustomers.filter(c => c.status === 'At Risk')
  const atRiskLTV = atRiskCustomers.reduce((s, c) => s + c.ltv, 0)

  const filteredCustomers = topCustomers
    .filter(c => customerFilter === 'All' || c.status === customerFilter)
    .sort((a, b) => {
      const mul = sortDir === 'desc' ? -1 : 1
      return (a[sortCol] - b[sortCol]) * mul
    })

  function handleSort(col: typeof sortCol) {
    if (col === sortCol) setSortDir(d => d === 'desc' ? 'asc' : 'desc')
    else { setSortCol(col); setSortDir('desc') }
  }

  const statusColor: Record<string, string> = {
    'Active': 'bg-emerald-100 text-emerald-700',
    'At Risk': 'bg-amber-100 text-amber-700',
    'Churned': 'bg-red-100 text-red-700',
    'New': 'bg-blue-100 text-blue-700',
  }
  const tierColor: Record<string, string> = {
    'Platinum': 'bg-purple-100 text-purple-700',
    'Gold': 'bg-yellow-100 text-yellow-700',
    'Silver': 'bg-gray-100 text-gray-600',
    'Bronze': 'bg-orange-50 text-orange-600',
  }

  const bestConvSource = trafficSources.reduce((a, b) => a.rate > b.rate ? a : b)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header — action title: what to know + what it covers */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Revenue up 18% — strong Q4 closes the year at $848k</h1>
            <p className="text-sm text-gray-500 mt-0.5">Full-year performance · Jan – Dec 2025</p>
          </div>
          {/* Metric toggle — now controls which line is highlighted */}
          <div className="flex gap-2">
            {(['revenue', 'expenses', 'profit'] as const).map(m => (
              <button
                key={m}
                onClick={() => setActiveMetric(m)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-colors ${
                  activeMetric === m
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* KPI Cards — revenue is hero (most important); others are supporting */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Total Revenue"
            value={`$${(totalRevenue / 1000).toFixed(0)}k`}
            sub="+18.2% vs last year"
            isHero
          />
          <StatCard
            label="Net Profit"
            value={`$${(totalProfit / 1000).toFixed(0)}k`}
            sub={`${((totalProfit / totalRevenue) * 100).toFixed(1)}% margin`}
          />
          <StatCard
            label="Total Orders"
            value={totalOrders.toLocaleString()}
            sub="from top 20 customers"
          />
          <StatCard
            label="Avg Order Value"
            value={`$${avgOrderValue.toFixed(0)}`}
            sub="+$42 vs last year"
          />
        </div>

        {/* Attention banner — surfaces critical insight from buried table */}
        {atRiskCustomers.length > 0 && (
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            <span className="text-amber-500 text-base shrink-0">&#9888;</span>
            <p className="text-sm text-amber-800">
              <span className="font-semibold">{atRiskCustomers.length} customers at risk</span>
              {' '}— ${(atRiskLTV / 1000).toFixed(0)}k combined LTV needs attention.{' '}
              <button
                className="underline font-medium hover:text-amber-900"
                onClick={() => setCustomerFilter('At Risk')}
              >
                View accounts
              </button>
            </p>
          </div>
        )}

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Line Chart — action title tells the story */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <div className="mb-1">
              <h2 className="font-semibold text-gray-800">
                Revenue grew every quarter — profit held above 40% margin all year
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Click Revenue / Expenses / Profit above to focus a line
              </p>
            </div>
            <div className="mt-4">
              <LineChart data={monthlyRevenue} activeMetric={activeMetric} />
            </div>
          </div>

          {/* Traffic — horizontal bar replaces donut; easier to compare proportions */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-1">
              Organic Search drives volume; Email converts best
            </h2>
            <p className="text-xs text-gray-400 mb-4">Sessions by source · 2025</p>
            <TrafficHBar data={trafficSources} />
          </div>
        </div>

        {/* Bar Chart + Recent Events */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-1">
              Toys & Sports surging; Books and Home &amp; Garden declining
            </h2>
            {/* Color legend — directly explains the encoding */}
            <div className="flex gap-4 text-xs text-gray-500 mb-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" /> &ge;15% growth
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-300 inline-block" /> Growing
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-red-300 inline-block" /> Declining
              </span>
            </div>
            <BarChart data={categoryData} />
            {/* Growth table — directly tied to bars, shows the insight */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              {categoryData.map(d => (
                <div key={d.category} className="flex items-center justify-between text-xs px-2 py-1 bg-gray-50 rounded">
                  <span className="text-gray-600">{d.category}</span>
                  <span className={`font-semibold ${d.growth >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {d.growth >= 0 ? '+' : ''}{d.growth}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Feed */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-4">Live Activity</h2>
            <div className="space-y-3">
              {recentEvents.map((ev, i) => {
                const icon: Record<string, string> = {
                  order: '🛒', refund: '↩️', signup: '👤', error: '⚠️', upgrade: '⬆️',
                }
                const bg: Record<string, string> = {
                  order: 'bg-indigo-50', refund: 'bg-orange-50', signup: 'bg-blue-50',
                  error: 'bg-red-50', upgrade: 'bg-emerald-50',
                }
                return (
                  <div key={i} className={`flex gap-3 p-2.5 rounded-lg ${bg[ev.type]}`}>
                    <span className="text-base">{icon[ev.type]}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-800 truncate">{ev.event}</p>
                      <p className="text-xs text-gray-500">{ev.user}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-gray-700">{ev.value}</p>
                      <p className="text-xs text-gray-400">{ev.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Traffic Table — action title highlights the key finding */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">
              Email &amp; Paid Search deliver highest conversion rates — consider shifting budget
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Email converts at {bestConvSource.rate}% — highest among all sources
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <tr>
                  {['Source', 'Sessions', 'Conversions', 'Conv. Rate', 'Revenue', 'Rev/Session'].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {trafficSources.map((row, i) => {
                  const isBestConv = row.source === bestConvSource.source
                  return (
                    <tr key={i} className={`transition-colors ${isBestConv ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}>
                      <td className={`px-4 py-3 font-medium ${isBestConv ? 'text-indigo-700' : 'text-gray-800'}`}>
                        {row.source}
                      </td>
                      <td className="px-4 py-3 text-gray-600 tabular-nums">{row.sessions.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-600 tabular-nums">{row.conversions.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-100 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${isBestConv ? 'bg-indigo-500' : 'bg-indigo-300'}`}
                              style={{ width: `${(row.rate / 8) * 100}%` }}
                            />
                          </div>
                          <span className={`tabular-nums ${isBestConv ? 'font-semibold text-indigo-700' : 'text-gray-700'}`}>
                            {row.rate}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 tabular-nums">${row.revenue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-600 tabular-nums">${(row.revenue / row.sessions).toFixed(2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h2 className="font-semibold text-gray-800">Top 20 Customers</h2>
              {customerFilter === 'All' && (
                <p className="text-xs text-gray-400 mt-0.5">
                  {atRiskCustomers.length} at-risk accounts · ${(atRiskLTV / 1000).toFixed(0)}k LTV at stake
                </p>
              )}
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {(['All', 'Active', 'At Risk', 'Churned', 'New'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setCustomerFilter(f)}
                  className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                    customerFilter === f
                      ? f === 'At Risk'
                        ? 'bg-amber-500 text-white'
                        : 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f}
                  {f === 'At Risk' && customerFilter !== 'At Risk' && (
                    <span className="ml-1 bg-amber-100 text-amber-700 rounded-full px-1 text-xs">
                      {atRiskCustomers.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">#</th>
                  <th className="px-4 py-3 text-left font-medium">Customer</th>
                  <th className="px-4 py-3 text-left font-medium">Region</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Tier</th>
                  <th
                    className="px-4 py-3 text-left font-medium cursor-pointer hover:text-gray-800 select-none"
                    onClick={() => handleSort('orders')}
                  >
                    Orders {sortCol === 'orders' ? (sortDir === 'desc' ? '↓' : '↑') : '⇅'}
                  </th>
                  <th
                    className="px-4 py-3 text-left font-medium cursor-pointer hover:text-gray-800 select-none"
                    onClick={() => handleSort('totalSpend')}
                  >
                    Total Spend {sortCol === 'totalSpend' ? (sortDir === 'desc' ? '↓' : '↑') : '⇅'}
                  </th>
                  <th
                    className="px-4 py-3 text-left font-medium cursor-pointer hover:text-gray-800 select-none"
                    onClick={() => handleSort('ltv')}
                  >
                    LTV {sortCol === 'ltv' ? (sortDir === 'desc' ? '↓' : '↑') : '⇅'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredCustomers.map((c, i) => {
                  const isAtRisk = c.status === 'At Risk'
                  return (
                    <tr key={c.id} className={`transition-colors ${isAtRisk ? 'bg-amber-50 hover:bg-amber-100' : 'hover:bg-gray-50'}`}>
                      <td className="px-4 py-3 text-gray-400 text-xs">{i + 1}</td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-gray-800">{c.name}</p>
                          <p className="text-xs text-gray-400">{c.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{c.region}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[c.status]}`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${tierColor[c.tier]}`}>
                          {c.tier}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700 font-medium tabular-nums">{c.orders}</td>
                      <td className="px-4 py-3 text-gray-700 tabular-nums">${c.totalSpend.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-100 rounded-full h-1.5">
                            <div
                              className="bg-violet-500 h-1.5 rounded-full"
                              style={{ width: `${(c.ltv / 214000) * 100}%` }}
                            />
                          </div>
                          <span className="text-gray-700 tabular-nums">${c.ltv.toLocaleString()}</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {filteredCustomers.length === 0 && (
              <div className="text-center py-10 text-gray-400 text-sm">No customers match this filter.</div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
