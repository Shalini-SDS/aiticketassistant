import { Link } from 'react-router';
import {
  LayoutDashboard,
  Plus,
  Ticket,
  Bell,
  Bot,
  Settings,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
  LogOut,
  Home
} from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function CustomerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    { label: "Open Tickets", value: "12", icon: Ticket, color: "primary", trend: "+3 this week" },
    { label: "Resolved Tickets", value: "47", icon: CheckCircle, color: "success", trend: "+8 this month" },
    { label: "Pending Responses", value: "3", icon: Clock, color: "warning", trend: "Avg 2h wait" },
    { label: "Escalations", value: "1", icon: AlertCircle, color: "destructive", trend: "Priority: High" }
  ];

  const recentTickets = [
    {
      id: "TKT-2847",
      category: "Payment Issue",
      priority: "high",
      status: "in-progress",
      lastUpdated: "2 hours ago",
      sentiment: "frustrated"
    },
    {
      id: "TKT-2845",
      category: "Product Inquiry",
      priority: "medium",
      status: "open",
      lastUpdated: "5 hours ago",
      sentiment: "neutral"
    },
    {
      id: "TKT-2842",
      category: "Shipping Delay",
      priority: "medium",
      status: "pending",
      lastUpdated: "1 day ago",
      sentiment: "concerned"
    },
    {
      id: "TKT-2838",
      category: "Refund Request",
      priority: "low",
      status: "resolved",
      lastUpdated: "2 days ago",
      sentiment: "satisfied"
    },
    {
      id: "TKT-2835",
      category: "Account Access",
      priority: "high",
      status: "resolved",
      lastUpdated: "3 days ago",
      sentiment: "neutral"
    }
  ];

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
      case 'resolved': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted/10 border-muted/20';
    }
  };

  const navigationItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/customer", active: true },
    { icon: Plus, label: "Create Ticket", href: "/create-ticket", active: false },
    { icon: Ticket, label: "My Tickets", href: "/customer", active: false },
    { icon: Bell, label: "Notifications", href: "/customer", active: false },
    { icon: Bot, label: "AI Assistant", href: "/customer", active: false },
    { icon: Settings, label: "Settings", href: "/customer", active: false }
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen bg-sidebar border-r border-sidebar-border transition-transform duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{ width: '280px' }}
      >
        <div className="p-6 border-b border-sidebar-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-lg font-semibold">SmartDesk AI</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 flex flex-col h-full">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-sidebar-accent text-sidebar-foreground mb-2 transition-all group border-b border-sidebar-border pb-4 mb-4"
          >
            <Home className="w-5 h-5 group-hover:text-primary transition-colors" />
            <span className="group-hover:text-primary transition-colors">Back to Home</span>
          </Link>
          {navigationItems.map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all group ${
                item.active
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'hover:bg-sidebar-accent text-sidebar-foreground'
              }`}
            >
              <item.icon className={`w-5 h-5 transition-colors ${item.active ? 'text-primary' : 'group-hover:text-primary'}`} />
              <span className={`transition-colors ${item.active ? 'text-primary' : 'group-hover:text-primary'}`}>{item.label}</span>
            </Link>
          ))}
          <div className="mt-auto pt-4 border-t border-sidebar-border">
            <Link
              to="/login"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all group"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </Link>
          </div>
        </nav>

      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-2xl font-bold">Customer Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, John!</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/create-ticket"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Create Ticket</span>
              </Link>
              <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-sm font-semibold">JD</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/30 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center`}
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                  <TrendingUp className="w-4 h-4 text-success" />
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                <div className="text-xs text-success">{stat.trend}</div>
              </motion.div>
            ))}
          </div>

          {/* Recent Tickets */}
          <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Recent Tickets</h2>
              <Link
                to="/customer/tickets"
                className="text-sm text-primary hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Ticket ID
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Category
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Priority
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Last Updated
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentTickets.map((ticket, index) => (
                    <tr
                      key={index}
                      className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-all"
                      onClick={() => window.location.href = `/ticket/${ticket.id}`}
                    >
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm">{ticket.id}</span>
                      </td>
                      <td className="py-4 px-4">{ticket.category}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs border ${getPriorityColor(
                            ticket.priority
                          )}`}
                        >
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs border ${getStatusColor(
                            ticket.status
                          )}`}
                        >
                          {ticket.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        {ticket.lastUpdated}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Assistant Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="fixed bottom-6 right-6 w-80 p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-xl border border-primary/30 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">AI Assistant</h3>
                <p className="text-xs text-muted-foreground">Here to help</p>
              </div>
            </div>
            <p className="text-sm mb-4">
              Need help? Ask me anything about your tickets or support process!
            </p>
            <button className="w-full py-2 rounded-xl bg-primary text-white hover:bg-primary/90 transition-all">
              Start Chat
            </button>
          </motion.div>
        </main>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}
