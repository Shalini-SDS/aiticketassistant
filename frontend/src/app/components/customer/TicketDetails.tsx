import { Link, useParams } from 'react-router';
import {
  ArrowLeft,
  Paperclip,
  Brain,
  TrendingUp,
  Clock,
  Heart,
  AlertTriangle,
  Send,
  CheckCircle,
  Circle,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

export default function TicketDetails() {
  const { id } = useParams();

  const ticketData = {
    id: id || 'TKT-2847',
    subject: 'Payment Failed - Order #12345',
    category: 'Payment Issue',
    priority: 'high',
    status: 'in-progress',
    created: '2 hours ago',
    customer: 'John Doe',
    orderId: 'ORD-12345',
    description:
      'I tried to complete my payment for order #12345 but the transaction keeps failing. I have tried multiple credit cards but none of them work. This is very frustrating as I need this order urgently.'
  };

  const aiInsights = {
    category: 'Payment Gateway Issue',
    priority: 'High',
    sentiment: 'Frustrated',
    sentimentScore: 72,
    slaRisk: 'Medium',
    escalationProbability: 34,
    similarTickets: 12
  };

  const timeline = [
    { status: 'created', label: 'Ticket Created', time: '2 hours ago', completed: true },
    { status: 'assigned', label: 'Assigned to Agent', time: '1.5 hours ago', completed: true },
    { status: 'in-progress', label: 'In Progress', time: '1 hour ago', completed: true },
    { status: 'resolved', label: 'Resolved', time: 'Pending', completed: false }
  ];

  const conversation = [
    {
      sender: 'customer',
      name: 'John Doe',
      message: ticketData.description,
      time: '2 hours ago'
    },
    {
      sender: 'agent',
      name: 'Sarah (Support Agent)',
      message:
        "Hi John! I'm so sorry to hear about this issue. I've checked your payment logs and I can see the transactions are failing at the gateway level. This appears to be related to a temporary issue with our payment processor.",
      time: '1.5 hours ago'
    },
    {
      sender: 'agent',
      name: 'Sarah (Support Agent)',
      message:
        "I've escalated this to our payments team and they're working on a fix. In the meantime, I can process your order manually if you'd like to try an alternative payment method. Would that work for you?",
      time: '1.5 hours ago'
    },
    {
      sender: 'customer',
      name: 'John Doe',
      message: 'Yes, that would be great! Can I use PayPal instead?',
      time: '1 hour ago'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/customer"
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold">Ticket #{ticketData.id}</h1>
                <p className="text-sm text-muted-foreground">{ticketData.subject}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-full bg-destructive/10 text-destructive text-sm border border-destructive/20">
                {ticketData.priority}
              </span>
              <span className="px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm border border-secondary/20">
                {ticketData.status}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto max-w-7xl p-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Side - Ticket Details & Conversation */}
          <div className="lg:col-span-2 space-y-6">
            {/* Ticket Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6"
            >
              <h2 className="text-lg font-semibold mb-4">Ticket Details</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-muted-foreground">Category</span>
                  <p className="font-medium">{ticketData.category}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Created</span>
                  <p className="font-medium">{ticketData.created}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Customer</span>
                  <p className="font-medium">{ticketData.customer}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Order ID</span>
                  <p className="font-medium">{ticketData.orderId}</p>
                </div>
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6"
            >
              <h2 className="text-lg font-semibold mb-6">Ticket Journey</h2>
              <div className="relative">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-4 pb-8 last:pb-0">
                    <div className="relative">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          item.completed
                            ? 'bg-success/20 text-success border-2 border-success'
                            : 'bg-white/5 text-muted-foreground border-2 border-white/10'
                        }`}
                      >
                        {item.completed ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </div>
                      {index < timeline.length - 1 && (
                        <div
                          className={`absolute left-5 top-10 w-0.5 h-full ${
                            item.completed ? 'bg-success/30' : 'bg-white/10'
                          }`}
                        ></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.label}</h3>
                      <p className="text-sm text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Conversation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6"
            >
              <h2 className="text-lg font-semibold mb-6">Conversation</h2>
              <div className="space-y-6 mb-6">
                {conversation.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex gap-4 ${msg.sender === 'customer' ? '' : 'flex-row-reverse'}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        msg.sender === 'customer'
                          ? 'bg-gradient-to-br from-primary to-secondary'
                          : 'bg-gradient-to-br from-warning to-destructive'
                      }`}
                    >
                      <span className="text-sm font-semibold">
                        {msg.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </span>
                    </div>
                    <div className={`flex-1 ${msg.sender === 'agent' ? 'text-right' : ''}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold">{msg.name}</span>
                        <span className="text-xs text-muted-foreground">{msg.time}</span>
                      </div>
                      <div
                        className={`inline-block p-4 rounded-2xl ${
                          msg.sender === 'customer'
                            ? 'bg-primary/10 border border-primary/20'
                            : 'bg-white/10 border border-white/10'
                        }`}
                      >
                        <p className="text-sm">{msg.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Input */}
              <div className="relative">
                <textarea
                  placeholder="Type your message..."
                  rows={3}
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                ></textarea>
                <button className="absolute bottom-3 right-3 p-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-all">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Side - AI Insights */}
          <div className="space-y-6">
            {/* AI Insights Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border border-primary/30 p-6 sticky top-24"
            >
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                AI Insights
              </h2>

              <div className="space-y-4">
                {/* Category */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-xs text-muted-foreground mb-1">Category</div>
                  <div className="font-semibold">{aiInsights.category}</div>
                </div>

                {/* Priority */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">Priority</span>
                    <TrendingUp className="w-4 h-4 text-destructive" />
                  </div>
                  <div className="font-semibold">{aiInsights.priority}</div>
                </div>

                {/* Sentiment */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">Sentiment</span>
                    <Heart className="w-4 h-4 text-warning" />
                  </div>
                  <div className="font-semibold mb-2">{aiInsights.sentiment}</div>
                  <div className="w-full h-2 bg-white/10 rounded-full">
                    <div
                      className="h-full bg-gradient-to-r from-warning to-destructive rounded-full"
                      style={{ width: `${aiInsights.sentimentScore}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {aiInsights.sentimentScore}% negative
                  </div>
                </div>

                {/* SLA Risk */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">SLA Risk</span>
                    <Clock className="w-4 h-4 text-warning" />
                  </div>
                  <div className="font-semibold">{aiInsights.slaRisk}</div>
                </div>

                {/* Escalation Probability */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">Escalation Risk</span>
                    <AlertTriangle className="w-4 h-4 text-warning" />
                  </div>
                  <div className="font-semibold">{aiInsights.escalationProbability}%</div>
                  <div className="w-full h-2 bg-white/10 rounded-full mt-2">
                    <div
                      className="h-full bg-gradient-to-r from-warning to-destructive rounded-full"
                      style={{ width: `${aiInsights.escalationProbability}%` }}
                    ></div>
                  </div>
                </div>

                {/* Similar Tickets */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">Similar Tickets</span>
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div className="font-semibold">{aiInsights.similarTickets} found</div>
                  <button className="text-xs text-primary hover:underline mt-2">
                    View Similar →
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Attachments */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6"
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Paperclip className="w-5 h-5" />
                Attachments
              </h3>
              <div className="space-y-3">
                {['screenshot-1.png', 'payment-error.jpg'].map((file, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Paperclip className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{file}</div>
                      <div className="text-xs text-muted-foreground">
                        {Math.floor(Math.random() * 500)}KB
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
