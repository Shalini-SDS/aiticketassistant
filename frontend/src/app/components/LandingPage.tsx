import { Link } from 'react-router';
import {
  Sparkles,
  Brain,
  Zap,
  Shield,
  TrendingUp,
  MessageSquare,
  Mic,
  Image as ImageIcon,
  ArrowRight,
  Check,
  BarChart3,
  AlertTriangle,
  Heart,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';

export default function LandingPage() {
  const features = [
    { icon: Brain, title: "AI Ticket Classification", description: "Automatically categorize and route tickets with 95%+ accuracy" },
    { icon: Heart, title: "Sentiment Detection", description: "Real-time emotion analysis to prioritize frustrated customers" },
    { icon: Zap, title: "Smart Routing", description: "Intelligent assignment to the right team instantly" },
    { icon: AlertTriangle, title: "Incident Detection", description: "Detect system outages before they escalate" },
    { icon: Clock, title: "SLA Prediction", description: "Predict and prevent SLA breaches proactively" },
    { icon: MessageSquare, title: "AI Reply Suggestions", description: "Generate contextual responses in seconds" },
    { icon: Mic, title: "Voice Complaint Support", description: "Convert voice complaints to actionable tickets" },
    { icon: ImageIcon, title: "Screenshot Understanding", description: "Extract insights from images automatically" }
  ];

  const workflow = [
    { step: "1", title: "Submit Ticket", description: "Customer creates ticket via any channel" },
    { step: "2", title: "AI Analysis", description: "Instant classification and prioritization" },
    { step: "3", title: "Smart Resolution", description: "Routed to best agent with AI suggestions" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold">SmartDesk AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#workflow" className="text-muted-foreground hover:text-foreground transition-colors">How it Works</a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
            <div className="relative group">
              <button className="text-muted-foreground hover:text-foreground transition-colors">Demos</button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-sidebar border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <Link to="/customer" className="block px-4 py-3 hover:bg-white/5 transition-colors rounded-t-xl">Customer Portal</Link>
                <Link to="/agent" className="block px-4 py-3 hover:bg-white/5 transition-colors">Agent Dashboard</Link>
                <Link to="/incidents" className="block px-4 py-3 hover:bg-white/5 transition-colors">Incident Detection</Link>
                <Link to="/analytics" className="block px-4 py-3 hover:bg-white/5 transition-colors">Analytics</Link>
                <Link to="/admin" className="block px-4 py-3 hover:bg-white/5 transition-colors rounded-b-xl">Admin Panel</Link>
              </div>
            </div>
            <Link to="/login" className="text-muted-foreground hover:text-foreground transition-colors">Login</Link>
            <Link to="/signup" className="px-6 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-all">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary">Powered by Advanced AI</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                AI-Powered Customer Support Intelligence
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Automate ticket classification, prioritization, incident detection, and support workflows using advanced AI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-medium hover:shadow-lg hover:shadow-primary/50 transition-all flex items-center justify-center gap-2"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
                >
                  Try Demo
                </Link>
              </div>
              <div className="mt-6 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                <p className="text-sm text-muted-foreground mb-3">Quick Demo Access:</p>
                <div className="flex flex-wrap gap-2">
                  <Link to="/customer" className="px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all text-sm">
                    Customer Portal →
                  </Link>
                  <Link to="/agent" className="px-4 py-2 rounded-lg bg-secondary/10 text-secondary hover:bg-secondary/20 transition-all text-sm">
                    Agent Dashboard →
                  </Link>
                  <Link to="/admin" className="px-4 py-2 rounded-lg bg-warning/10 text-warning hover:bg-warning/20 transition-all text-sm">
                    Admin Panel →
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8 backdrop-blur-xl border border-white/10">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Tickets Processed", value: "1.2M+", trend: "+23%" },
                    { label: "Avg Response Time", value: "< 2min", trend: "-45%" },
                    { label: "Customer Satisfaction", value: "98%", trend: "+12%" },
                    { label: "Incidents Detected", value: "847", trend: "Real-time" }
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
                    >
                      <div className="text-2xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                      <div className="text-xs text-success">{stat.trend}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/30 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/30 rounded-full blur-3xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful AI Features</h2>
            <p className="text-xl text-muted-foreground">Everything you need to deliver exceptional customer support</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/50 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-primary/50 transition-all">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-20 px-6 bg-gradient-to-b from-transparent to-primary/5">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Simple, intelligent, automated</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {workflow.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/50 transition-all">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {i < workflow.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 w-8 h-8 text-primary/50" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Preview */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Real-Time Intelligence</h2>
            <p className="text-xl text-muted-foreground">Monitor everything that matters</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, label: "Ticket Spikes", value: "+127%", color: "warning" },
              { icon: AlertTriangle, label: "Incident Alerts", value: "3 Active", color: "destructive" },
              { icon: Heart, label: "Sentiment Trends", value: "Positive", color: "success" },
              { icon: BarChart3, label: "SLA Compliance", value: "94%", color: "primary" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <item.icon className={`w-10 h-10 mb-4 text-${item.color}`} />
                <div className="text-3xl font-bold mb-2">{item.value}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-gradient-to-b from-transparent to-secondary/5">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by Leading Teams</h2>
            <p className="text-xl text-muted-foreground">See what our customers say</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Head of Support, TechCorp", text: "SmartDesk AI reduced our response time by 60%. The AI insights are game-changing." },
              { name: "Michael Chen", role: "CX Director, ShopEase", text: "Incident detection caught a payment outage before customers even noticed. Incredible." },
              { name: "Emily Rodriguez", role: "Support Manager, CloudBase", text: "Our team efficiency doubled. The AI suggestions are spot-on every time." }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="w-5 h-5 text-warning">★</div>
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold">SmartDesk AI</span>
              </div>
              <p className="text-sm text-muted-foreground">AI-Powered Customer Support Intelligence Platform</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">AI Classification</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Sentiment Analysis</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Incident Detection</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Analytics</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Docs</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                {['Twitter', 'LinkedIn', 'GitHub'].map((social, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
                    <span className="text-xs">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
            © 2026 SmartDesk AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
