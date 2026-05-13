import { useState } from 'react';
import { Link } from 'react-router';
import {
  Users,
  Settings,
  Shield,
  Activity,
  Clock,
  Zap,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  X,
  Home,
  BarChart3
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('agents');

  const agents = [
    {
      name: 'Sarah Johnson',
      email: 'sarah@smartdesk.ai',
      role: 'Senior Agent',
      status: 'online',
      tickets: 23,
      avgResponse: '12 min',
      satisfaction: 96
    },
    {
      name: 'Michael Chen',
      email: 'michael@smartdesk.ai',
      role: 'Agent',
      status: 'online',
      tickets: 18,
      avgResponse: '15 min',
      satisfaction: 94
    },
    {
      name: 'Emily Rodriguez',
      email: 'emily@smartdesk.ai',
      role: 'Team Lead',
      status: 'away',
      tickets: 31,
      avgResponse: '10 min',
      satisfaction: 98
    },
    {
      name: 'David Brown',
      email: 'david@smartdesk.ai',
      role: 'Agent',
      status: 'offline',
      tickets: 0,
      avgResponse: 'N/A',
      satisfaction: 92
    }
  ];

  const systemHealth = [
    { service: 'API Server', status: 'operational', uptime: '99.99%', latency: '45ms' },
    { service: 'Database', status: 'operational', uptime: '99.98%', latency: '23ms' },
    { service: 'AI Engine', status: 'degraded', uptime: '98.5%', latency: '187ms' },
    { service: 'Email Service', status: 'operational', uptime: '99.95%', latency: '112ms' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-success';
      case 'away':
        return 'bg-warning';
      case 'offline':
        return 'bg-muted-foreground';
      default:
        return 'bg-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
            >
              <Home className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold mb-2">Admin Control Panel</h1>
              <p className="text-muted-foreground">System management and configuration</p>
            </div>
          </div>
          <Link
            to="/analytics"
            className="px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-all flex items-center gap-2"
          >
            <BarChart3 className="w-4 h-4" />
            <span>View Analytics</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* System Overview Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Agents', value: '42', icon: Users, color: 'primary' },
            { label: 'System Load', value: '67%', icon: Activity, color: 'warning' },
            { label: 'Uptime', value: '99.9%', icon: TrendingUp, color: 'success' },
            { label: 'AI Accuracy', value: '96%', icon: Zap, color: 'secondary' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center`}
                >
                  <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex gap-2 border-b border-white/10">
            {[
              { id: 'agents', label: 'Manage Agents', icon: Users },
              { id: 'teams', label: 'Team Workload', icon: Activity },
              { id: 'sla', label: 'SLA Settings', icon: Clock },
              { id: 'ai', label: 'AI Configuration', icon: Zap },
              { id: 'system', label: 'System Health', icon: Shield }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 flex items-center gap-2 transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'agents' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Agent Management</h2>
              <button className="px-6 py-2 rounded-xl bg-primary text-white hover:bg-primary/90 transition-all">
                Add New Agent
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Agent
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Role
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Active Tickets
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Avg Response
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Satisfaction
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {agents.map((agent, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-all">
                      <td className="py-4 px-4">
                        <div>
                          <div className="font-medium">{agent.name}</div>
                          <div className="text-sm text-muted-foreground">{agent.email}</div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">
                          {agent.role}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`}></div>
                          <span className="text-sm capitalize">{agent.status}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">{agent.tickets}</td>
                      <td className="py-4 px-4 text-muted-foreground">{agent.avgResponse}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-white/10 rounded-full max-w-[60px]">
                            <div
                              className="h-full bg-gradient-to-r from-success to-primary rounded-full"
                              style={{ width: `${agent.satisfaction}%` }}
                            ></div>
                          </div>
                          <span className="text-sm">{agent.satisfaction}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all">
                            <Settings className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg bg-destructive/10 hover:bg-destructive/20 text-destructive transition-all">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'teams' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {[
              { team: 'Payments Team', agents: 12, activeTickets: 47, avgLoad: 78, status: 'high' },
              { team: 'Support Team', agents: 18, activeTickets: 89, avgLoad: 65, status: 'medium' },
              { team: 'Tech Support', agents: 8, activeTickets: 34, avgLoad: 56, status: 'optimal' },
              { team: 'Billing Team', agents: 6, activeTickets: 23, avgLoad: 50, status: 'optimal' }
            ].map((team, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{team.team}</h3>
                    <p className="text-sm text-muted-foreground">{team.agents} agents</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      team.status === 'high'
                        ? 'bg-destructive/10 text-destructive'
                        : team.status === 'medium'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-success/10 text-success'
                    }`}
                  >
                    {team.status} load
                  </span>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Active Tickets</span>
                      <span className="font-semibold">{team.activeTickets}</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        style={{ width: '70%' }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Average Load</span>
                      <span className="font-semibold">{team.avgLoad}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full">
                      <div
                        className={`h-full rounded-full ${
                          team.avgLoad > 70
                            ? 'bg-gradient-to-r from-warning to-destructive'
                            : 'bg-gradient-to-r from-success to-primary'
                        }`}
                        style={{ width: `${team.avgLoad}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'sla' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6"
          >
            <h2 className="text-xl font-semibold mb-6">SLA Configuration</h2>
            <div className="space-y-6">
              {[
                { priority: 'Critical', responseTime: '15 minutes', resolutionTime: '2 hours' },
                { priority: 'High', responseTime: '1 hour', resolutionTime: '4 hours' },
                { priority: 'Medium', responseTime: '4 hours', resolutionTime: '24 hours' },
                { priority: 'Low', responseTime: '24 hours', resolutionTime: '72 hours' }
              ].map((sla, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl bg-white/5 border border-white/10 grid md:grid-cols-3 gap-6"
                >
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Priority</label>
                    <input
                      type="text"
                      value={sla.priority}
                      readOnly
                      className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">
                      Response Time
                    </label>
                    <input
                      type="text"
                      value={sla.responseTime}
                      className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">
                      Resolution Time
                    </label>
                    <input
                      type="text"
                      value={sla.resolutionTime}
                      className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              ))}
              <button className="px-6 py-3 rounded-xl bg-primary text-white hover:bg-primary/90 transition-all">
                Save Changes
              </button>
            </div>
          </motion.div>
        )}

        {activeTab === 'ai' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border border-primary/30 p-6"
          >
            <h2 className="text-xl font-semibold mb-6">AI Engine Configuration</h2>
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold mb-1">Sentiment Analysis</h3>
                    <p className="text-sm text-muted-foreground">
                      Detect customer emotions in real-time
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="text-success">96%</span>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold mb-1">Auto Classification</h3>
                    <p className="text-sm text-muted-foreground">
                      Automatically categorize incoming tickets
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="text-success">94%</span>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold mb-1">Incident Detection</h3>
                    <p className="text-sm text-muted-foreground">
                      Identify patterns and system outages
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sensitivity</span>
                  <span className="text-warning">High</span>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold mb-1">Smart Routing</h3>
                    <p className="text-sm text-muted-foreground">
                      Route tickets to best-fit agents automatically
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Efficiency</span>
                  <span className="text-success">98%</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'system' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6"
          >
            <h2 className="text-xl font-semibold mb-6">System Health Monitoring</h2>
            <div className="space-y-4">
              {systemHealth.map((service, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        service.status === 'operational'
                          ? 'bg-success/10'
                          : 'bg-warning/10'
                      }`}
                    >
                      {service.status === 'operational' ? (
                        <CheckCircle className="w-6 h-6 text-success" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-warning" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{service.service}</h3>
                      <span
                        className={`text-sm capitalize ${
                          service.status === 'operational' ? 'text-success' : 'text-warning'
                        }`}
                      >
                        {service.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-8 text-sm">
                    <div>
                      <span className="text-muted-foreground">Uptime: </span>
                      <span className="font-semibold">{service.uptime}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Latency: </span>
                      <span className="font-semibold">{service.latency}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
