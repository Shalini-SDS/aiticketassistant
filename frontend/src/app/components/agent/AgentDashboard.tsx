import { Link } from 'react-router';
import {
  LayoutDashboard,
  Ticket,
  AlertTriangle,
  Users,
  BarChart3,
  Brain,
  Sparkles,
  TrendingUp,
  Clock,
  Heart,
  Zap,
  Home,
  LogOut
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AgentDashboard() {
  const stats = [
    { label: "Open Tickets", value: "342", icon: Ticket, color: "primary", trend: "+23 today" },
    { label: "High Priority", value: "28", icon: TrendingUp, color: "destructive", trend: "Action needed" },
    { label: "SLA Risks", value: "15", icon: Clock, color: "warning", trend: "< 2h remaining" },
    { label: "Active Incidents", value: "3", icon: AlertTriangle, color: "destructive", trend: "Critical" }
  ];

  const tickets = [
    {
      id: "TKT-2847",
      customer: "John Doe",
      category: "Payment Issue",
      sentiment: "frustrated",
      priority: "high",
      assignedTeam: "Payments",
      status: "open",
      sla: "1h 23m",
      lastActivity: "5m ago"
    },
    {
      id: "TKT-2846",
      customer: "Alice Smith",
      category: "Shipping Delay",
      sentiment: "concerned",
      priority: "medium",
      assignedTeam: "Logistics",
      status: "in-progress",
      sla: "3h 45m",
      lastActivity: "12m ago"
    },
    {
      id: "TKT-2845",
      customer: "Bob Johnson",
      category: "Product Inquiry",
      sentiment: "neutral",
      priority: "medium",
      assignedTeam: "Support",
      status: "open",
      sla: "5h 12m",
      lastActivity: "23m ago"
    },
    {
      id: "TKT-2844",
      customer: "Carol White",
      category: "Refund Request",
      sentiment: "angry",
      priority: "high",
      assignedTeam: "Billing",
      status: "pending",
      sla: "45m",
      lastActivity: "2m ago"
    },
    {
      id: "TKT-2843",
      customer: "David Brown",
      category: "Technical Issue",
      sentiment: "frustrated",
      priority: "high",
      assignedTeam: "Tech Support",
      status: "escalated",
      sla: "30m",
      lastActivity: "1m ago"
    }
  ];

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'angry': return 'text-destructive bg-destructive/10';
      case 'frustrated': return 'text-warning bg-warning/10';
      case 'concerned': return 'text-warning bg-warning/10';
      case 'neutral': return 'text-muted-foreground bg-white/5';
      case 'satisfied': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-white/5';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted/10 border-muted/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-primary bg-primary/10 border-primary/20';
      case 'in-progress': return 'text-secondary bg-secondary/10 border-secondary/20';
      case 'pending': return 'text-warning bg-warning/10 border-warning/20';
      case 'escalated': return 'text-destructive bg-destructive/10 border-destructive/20';
      default: return 'text-muted-foreground bg-muted/10 border-muted/20';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Agent Command Center</h1>
              <p className="text-sm text-muted-foreground">AI-Powered Operations Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-success/10 border border-success/20 flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-success">Online</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-warning to-destructive flex items-center justify-center">
              <span className="text-sm font-semibold">SA</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-white/10 min-h-screen p-4 flex flex-col">
          <nav className="space-y-2 flex-1">
            <Link
              to="/"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted-foreground transition-all mb-4 border-b border-white/10 pb-4"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            {[
              { icon: LayoutDashboard, label: "Dashboard", active: true, href: "/agent" },
              { icon: Ticket, label: "Assigned Tickets", badge: "28", href: "/agent" },
              { icon: AlertTriangle, label: "Incident Alerts", badge: "3", href: "/incidents" },
              { icon: Users, label: "Team Queue", href: "/agent" },
              { icon: BarChart3, label: "Analytics", href: "/analytics" },
              { icon: Brain, label: "AI Insights", href: "/agent" }
            ].map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                  item.active
                    ? 'bg-primary/10 text-primary border border-primary/20'
                    : 'hover:bg-white/5 text-muted-foreground'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-1 rounded-full bg-destructive text-white text-xs">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10">
            <Link
              to="/login"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-primary/30 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl"></div>
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center`}
                    >
                      <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                    </div>
                    {index === 0 && <TrendingUp className="w-4 h-4 text-success" />}
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                  <div className={`text-xs ${index < 2 ? 'text-success' : 'text-warning'}`}>
                    {stat.trend}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Ticket Queue */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Active Ticket Queue</h2>
                  <div className="flex items-center gap-3">
                    <select className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
                      <option>All Teams</option>
                      <option>My Tickets</option>
                      <option>High Priority</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">
                          ID
                        </th>
                        <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">
                          Customer
                        </th>
                        <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">
                          Category
                        </th>
                        <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">
                          Sentiment
                        </th>
                        <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">
                          Priority
                        </th>
                        <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">
                          Status
                        </th>
                        <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground">
                          SLA
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {tickets.map((ticket, index) => (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-all"
                        >
                          <td className="py-4 px-3">
                            <span className="font-mono text-xs">{ticket.id}</span>
                          </td>
                          <td className="py-4 px-3 text-sm">{ticket.customer}</td>
                          <td className="py-4 px-3 text-sm">{ticket.category}</td>
                          <td className="py-4 px-3">
                            <div className="flex items-center gap-2">
                              <Heart
                                className={`w-4 h-4 ${getSentimentColor(ticket.sentiment)}`}
                              />
                              <span className="text-xs capitalize">{ticket.sentiment}</span>
                            </div>
                          </td>
                          <td className="py-4 px-3">
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs border ${getPriorityColor(
                                ticket.priority
                              )}`}
                            >
                              {ticket.priority}
                            </span>
                          </td>
                          <td className="py-4 px-3">
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs border ${getStatusColor(
                                ticket.status
                              )}`}
                            >
                              {ticket.status}
                            </span>
                          </td>
                          <td className="py-4 px-3">
                            <span
                              className={`text-xs ${
                                parseInt(ticket.sla) < 60 ? 'text-destructive' : 'text-warning'
                              }`}
                            >
                              {ticket.sla}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* AI Intelligence Panel */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border border-primary/30 p-6"
              >
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-primary" />
                  AI Suggested Reply
                </h3>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-4">
                  <p className="text-sm mb-3">
                    "Hi John, I understand your frustration. I've checked your payment logs and see
                    the gateway error. Our team is working on a fix. Can I process this manually
                    via PayPal instead?"
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-success">95% confidence</span>
                    <button className="px-3 py-1 rounded-lg bg-primary text-white text-xs hover:bg-primary/90">
                      Use This
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-secondary" />
                  Similar Tickets
                </h3>
                <div className="space-y-2 mb-4">
                  {['TKT-2801', 'TKT-2785', 'TKT-2762'].map((id, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-all cursor-pointer"
                    >
                      <span className="text-xs font-mono">{id}</span>
                      <span className="text-xs text-muted-foreground">Payment Issue</span>
                    </div>
                  ))}
                </div>

                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                  Escalation Risk
                </h3>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold">34%</span>
                    <span className="text-xs text-warning">Medium Risk</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full mb-2">
                    <div className="h-full w-1/3 bg-gradient-to-r from-warning to-destructive rounded-full"></div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    High sentiment score + SLA risk
                  </p>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <h4 className="text-sm font-semibold mb-2">Emotion Score</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="w-4 h-4 text-warning" />
                    <span className="text-sm">Frustrated</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full">
                    <div className="h-full w-3/4 bg-gradient-to-r from-warning to-destructive rounded-full"></div>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-sm font-semibold mb-3">Recommended Actions</h4>
                  <div className="space-y-2">
                    {[
                      'Prioritize response',
                      'Escalate to senior agent',
                      'Offer compensation'
                    ].map((action, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 p-2 rounded-lg bg-white/5 text-xs"
                      >
                        <Zap className="w-3 h-3 text-primary" />
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
