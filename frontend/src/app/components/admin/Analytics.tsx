import { Link } from 'react-router';
import { BarChart3, TrendingUp, Users, Clock, Award, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

export default function Analytics() {
  const ticketTrendData = [
    { month: 'Jan', tickets: 245, resolved: 220 },
    { month: 'Feb', tickets: 312, resolved: 295 },
    { month: 'Mar', tickets: 428, resolved: 410 },
    { month: 'Apr', tickets: 398, resolved: 385 },
    { month: 'May', tickets: 456, resolved: 442 },
    { month: 'Jun', tickets: 512, resolved: 498 }
  ];

  const categoryData = [
    { name: 'Payment', value: 342, color: '#EF4444' },
    { name: 'Shipping', value: 256, color: '#F59E0B' },
    { name: 'Product', value: 189, color: '#10B981' },
    { name: 'Refund', value: 145, color: '#3B82F6' },
    { name: 'Technical', value: 98, color: '#8B5CF6' }
  ];

  const resolutionTimeData = [
    { category: 'Payment', avgTime: 45 },
    { category: 'Shipping', avgTime: 67 },
    { category: 'Product', avgTime: 32 },
    { category: 'Refund', avgTime: 78 },
    { category: 'Technical', avgTime: 92 }
  ];

  const teamPerformanceData = [
    { team: 'Payments', efficiency: 95, satisfaction: 92, responseTime: 88 },
    { team: 'Support', efficiency: 88, satisfaction: 90, responseTime: 85 },
    { team: 'Tech', efficiency: 82, satisfaction: 86, responseTime: 78 },
    { team: 'Billing', efficiency: 90, satisfaction: 88, responseTime: 92 }
  ];

  const sentimentTrendData = [
    { week: 'Week 1', positive: 65, neutral: 25, negative: 10 },
    { week: 'Week 2', positive: 68, neutral: 22, negative: 10 },
    { week: 'Week 3', positive: 72, neutral: 20, negative: 8 },
    { week: 'Week 4', positive: 75, neutral: 18, negative: 7 }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="container mx-auto flex items-center gap-4">
          <Link
            to="/admin"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Business intelligence and performance metrics</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {[
            { label: 'Total Tickets', value: '2,431', change: '+12%', icon: BarChart3, color: 'primary' },
            { label: 'Avg Resolution', value: '47 min', change: '-23%', icon: Clock, color: 'success' },
            { label: 'Satisfaction', value: '94%', change: '+5%', icon: Award, color: 'warning' },
            { label: 'Active Agents', value: '42', change: '+3', icon: Users, color: 'secondary' },
            { label: 'SLA Compliance', value: '96%', change: '+2%', icon: TrendingUp, color: 'success' }
          ].map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-${metric.color}/10 flex items-center justify-center`}
                >
                  <metric.icon className={`w-6 h-6 text-${metric.color}`} />
                </div>
                <span className="text-xs text-success">{metric.change}</span>
              </div>
              <div className="text-2xl font-bold mb-1">{metric.value}</div>
              <div className="text-sm text-muted-foreground">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Ticket Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <h2 className="text-xl font-semibold mb-6">Ticket Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ticketTrendData}>
                <XAxis dataKey="month" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="tickets"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', r: 5 }}
                  name="Total Tickets"
                />
                <Line
                  type="monotone"
                  dataKey="resolved"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 5 }}
                  name="Resolved"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Tickets by Category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <h2 className="text-xl font-semibold mb-6">Tickets by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {categoryData.map((cat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  ></div>
                  <span className="text-sm">
                    {cat.name}: {cat.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Resolution Time by Category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <h2 className="text-xl font-semibold mb-6">Average Resolution Time (minutes)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={resolutionTimeData}>
                <XAxis dataKey="category" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
                <Bar dataKey="avgTime" fill="#06B6D4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Team Performance Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <h2 className="text-xl font-semibold mb-6">Team Performance Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={teamPerformanceData}>
                <PolarGrid stroke="#94A3B8" />
                <PolarAngleAxis dataKey="team" stroke="#94A3B8" />
                <PolarRadiusAxis stroke="#94A3B8" />
                <Radar
                  name="Efficiency"
                  dataKey="efficiency"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.3}
                />
                <Radar
                  name="Satisfaction"
                  dataKey="satisfaction"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.3}
                />
                <Legend />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Sentiment Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6">Customer Sentiment Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sentimentTrendData}>
              <XAxis dataKey="week" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px'
                }}
              />
              <Legend />
              <Bar dataKey="positive" stackId="a" fill="#10B981" name="Positive" />
              <Bar dataKey="neutral" stackId="a" fill="#F59E0B" name="Neutral" />
              <Bar dataKey="negative" stackId="a" fill="#EF4444" name="Negative" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* SLA Compliance Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
        >
          <h2 className="text-xl font-semibold mb-6">SLA Compliance by Team</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Team
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Total Tickets
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Within SLA
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Compliance %
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Avg Response
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { team: 'Payments', total: 342, withinSLA: 334, compliance: 98, avgResponse: '23 min' },
                  { team: 'Support', total: 456, withinSLA: 438, compliance: 96, avgResponse: '31 min' },
                  { team: 'Tech Support', total: 189, withinSLA: 178, compliance: 94, avgResponse: '45 min' },
                  { team: 'Billing', total: 234, withinSLA: 227, compliance: 97, avgResponse: '28 min' }
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-all">
                    <td className="py-4 px-4 font-medium">{row.team}</td>
                    <td className="py-4 px-4">{row.total}</td>
                    <td className="py-4 px-4">{row.withinSLA}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-white/10 rounded-full max-w-[100px]">
                          <div
                            className="h-full bg-gradient-to-r from-success to-primary rounded-full"
                            style={{ width: `${row.compliance}%` }}
                          ></div>
                        </div>
                        <span className="text-success font-semibold">{row.compliance}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{row.avgResponse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
