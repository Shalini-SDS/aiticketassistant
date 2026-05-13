import { Link } from 'react-router';
import { AlertTriangle, TrendingUp, Activity, Clock, Users, Zap, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export default function IncidentDashboard() {
  const spikeData = [
    { time: '10:00', tickets: 12 },
    { time: '10:20', tickets: 15 },
    { time: '10:40', tickets: 45 },
    { time: '11:00', tickets: 89 },
    { time: '11:20', tickets: 124 },
    { time: '11:40', tickets: 98 },
    { time: '12:00', tickets: 67 }
  ];

  const categoryData = [
    { name: 'Payment', value: 124, color: '#EF4444' },
    { name: 'Shipping', value: 23, color: '#F59E0B' },
    { name: 'Product', value: 12, color: '#10B981' },
    { name: 'Other', value: 8, color: '#3B82F6' }
  ];

  const sentimentData = [
    { time: '10:00', positive: 40, neutral: 35, negative: 25 },
    { time: '10:30', positive: 35, neutral: 30, negative: 35 },
    { time: '11:00', positive: 20, neutral: 25, negative: 55 },
    { time: '11:30', positive: 15, neutral: 20, negative: 65 },
    { time: '12:00', positive: 25, neutral: 30, negative: 45 }
  ];

  const liveAlerts = [
    {
      time: '2 min ago',
      severity: 'critical',
      title: 'Spike in payment failure complaints',
      count: '47 new tickets'
    },
    {
      time: '8 min ago',
      severity: 'warning',
      title: 'Elevated negative sentiment detected',
      count: '72% negative emotions'
    },
    {
      time: '15 min ago',
      severity: 'info',
      title: 'SLA breach prediction',
      count: '12 tickets at risk'
    }
  ];

  const incidentClusters = [
    {
      id: 'INC-001',
      issue: 'Payment gateway timeout',
      tickets: 89,
      affectedUsers: 124,
      avgSentiment: 'Very Negative',
      team: 'Payments'
    },
    {
      id: 'INC-002',
      issue: 'Checkout page error',
      tickets: 23,
      affectedUsers: 35,
      avgSentiment: 'Negative',
      team: 'Tech Support'
    },
    {
      id: 'INC-003',
      issue: 'Order confirmation delay',
      tickets: 12,
      affectedUsers: 18,
      avgSentiment: 'Concerned',
      team: 'Operations'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Alert Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-destructive/20 to-warning/20 border-b-2 border-destructive/50 backdrop-blur-xl"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-destructive flex items-center justify-center animate-pulse">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold flex items-center gap-2">
                🚨 Possible Payment Gateway Outage Detected
              </h2>
              <p className="text-sm text-muted-foreground">
                124 users reported payment failures within 20 minutes - Investigating now
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-6 py-2 rounded-xl bg-destructive text-white hover:bg-destructive/90 transition-all">
                Take Action
              </button>
              <button className="px-6 py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all">
                View Details
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <Link
            to="/agent"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Incident Detection Dashboard</h1>
            <p className="text-muted-foreground">Real-time operational monitoring powered by AI</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Incidents', value: '3', icon: AlertTriangle, color: 'destructive' },
            { label: 'Affected Users', value: '177', icon: Users, color: 'warning' },
            { label: 'Complaint Spike', value: '+342%', icon: TrendingUp, color: 'destructive' },
            { label: 'Avg Resolution', value: '23 min', icon: Clock, color: 'primary' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center`}
                >
                  <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                </div>
                <Activity className="w-4 h-4 text-destructive animate-pulse" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Complaint Spike Graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <h2 className="text-xl font-semibold mb-6">Complaint Spike Detection</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={spikeData}>
                <XAxis dataKey="time" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="tickets"
                  stroke="#EF4444"
                  strokeWidth={3}
                  dot={{ fill: '#EF4444', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 rounded-xl bg-destructive/10 border border-destructive/20">
              <p className="text-sm">
                ⚠️ <strong>Anomaly Detected:</strong> 10x normal ticket volume at 11:20 AM
              </p>
            </div>
          </motion.div>

          {/* Category Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <h2 className="text-xl font-semibold mb-6">Category Distribution</h2>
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

        {/* Sentiment Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6">Sentiment Trend Analysis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sentimentData}>
              <XAxis dataKey="time" stroke="#94A3B8" />
              <YAxis stroke="#94A3B8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px'
                }}
              />
              <Legend />
              <Bar dataKey="positive" stackId="a" fill="#10B981" />
              <Bar dataKey="neutral" stackId="a" fill="#F59E0B" />
              <Bar dataKey="negative" stackId="a" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* AI Incident Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border border-primary/30 mb-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                AI Incident Summary
              </h2>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-4">
                <p className="text-lg mb-2">
                  <strong>124 users</strong> reported payment failures within <strong>20 minutes</strong>
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  Pattern detected: All failures occurred during checkout with credit card
                  payments. Error code: GATEWAY_TIMEOUT. Likely cause: Payment processor
                  outage.
                </p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-all">
                    Create Incident Report
                  </button>
                  <button className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 hover:bg-white/20 transition-all">
                    Notify Engineering
                  </button>
                </div>
              </div>
            </div>

            {/* Similar Complaint Clusters */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <h2 className="text-xl font-semibold mb-6">Incident Clusters</h2>
              <div className="space-y-4">
                {incidentClusters.map((cluster, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-sm text-primary">{cluster.id}</span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              i === 0
                                ? 'bg-destructive/10 text-destructive'
                                : 'bg-warning/10 text-warning'
                            }`}
                          >
                            {i === 0 ? 'Critical' : 'Warning'}
                          </span>
                        </div>
                        <h3 className="font-semibold">{cluster.issue}</h3>
                      </div>
                      <AlertTriangle className={`w-5 h-5 ${i === 0 ? 'text-destructive' : 'text-warning'}`} />
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Tickets</span>
                        <p className="font-semibold">{cluster.tickets}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Users</span>
                        <p className="font-semibold">{cluster.affectedUsers}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Team</span>
                        <p className="font-semibold">{cluster.team}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Live Incident Feed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 sticky top-8">
              <h2 className="text-xl font-semibold mb-6">Live Alert Feed</h2>
              <div className="space-y-4">
                {liveAlerts.map((alert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className={`p-4 rounded-xl border ${
                      alert.severity === 'critical'
                        ? 'bg-destructive/10 border-destructive/30'
                        : alert.severity === 'warning'
                        ? 'bg-warning/10 border-warning/30'
                        : 'bg-primary/10 border-primary/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          alert.severity === 'critical'
                            ? 'bg-destructive animate-pulse'
                            : alert.severity === 'warning'
                            ? 'bg-warning animate-pulse'
                            : 'bg-primary animate-pulse'
                        }`}
                      ></div>
                      <div className="flex-1">
                        <div className="text-xs text-muted-foreground mb-1">{alert.time}</div>
                        <h3 className="text-sm font-semibold mb-1">{alert.title}</h3>
                        <p className="text-xs text-muted-foreground">{alert.count}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                <h3 className="text-sm font-semibold mb-2">System Status</h3>
                <div className="space-y-2">
                  {[
                    { service: 'Payment Gateway', status: 'degraded', color: 'warning' },
                    { service: 'Email Service', status: 'operational', color: 'success' },
                    { service: 'API Server', status: 'operational', color: 'success' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span>{item.service}</span>
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full bg-${item.color} ${
                            item.status === 'degraded' ? 'animate-pulse' : ''
                          }`}
                        ></div>
                        <span className={`text-${item.color} capitalize`}>{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
