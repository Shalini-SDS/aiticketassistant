import { useState } from 'react';
import { Link } from 'react-router';
import {
  Sparkles,
  ArrowLeft,
  Upload,
  Mic,
  Brain,
  TrendingUp,
  Clock,
  AlertCircle,
  Heart,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';

export default function CreateTicket() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [description, setDescription] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAiAnalysis({
        category: 'Payment Issue',
        priority: 'High',
        sentiment: 'Frustrated',
        assignedTeam: 'Payments Team',
        estimatedSLA: '2 hours',
        confidence: 94
      });
      setIsAnalyzing(false);
    }, 2000);
  };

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
                <h1 className="text-2xl font-bold">Create Support Ticket</h1>
                <p className="text-sm text-muted-foreground">AI-powered ticket submission</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">AI Analysis Enabled</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto max-w-7xl p-6">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8">
              <h2 className="text-xl font-semibold mb-6">Ticket Details</h2>

              <form className="space-y-6">
                {/* Subject */}
                <div>
                  <label className="block text-sm mb-2">Subject *</label>
                  <input
                    type="text"
                    placeholder="Brief summary of your issue"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                {/* Order ID */}
                <div>
                  <label className="block text-sm mb-2">Order ID (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g., ORD-12345"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm mb-2">Category (Optional)</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                    <option value="">Auto-detect with AI</option>
                    <option value="payment">Payment Issue</option>
                    <option value="shipping">Shipping & Delivery</option>
                    <option value="product">Product Inquiry</option>
                    <option value="refund">Refund Request</option>
                    <option value="account">Account Access</option>
                    <option value="technical">Technical Issue</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm mb-2">Description *</label>
                  <div className="relative">
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe your issue in detail. The more information you provide, the better our AI can help..."
                      rows={8}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    ></textarea>
                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleAnalyze}
                        className="px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all text-sm flex items-center gap-2"
                      >
                        <Brain className="w-4 h-4" />
                        Analyze
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    💡 Tip: Include order numbers, error messages, or screenshots for faster resolution
                  </p>
                </div>
              </form>
            </div>
          </motion.div>

          {/* Right Side - AI Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Upload Screenshot */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                Upload Screenshot
              </h3>
              <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-primary/50 transition-all cursor-pointer">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-2">
                  Drag & drop or click to upload
                </p>
                <p className="text-xs text-muted-foreground">
                  PNG, JPG up to 10MB
                </p>
              </div>
            </div>

            {/* Voice Complaint */}
            <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Mic className="w-5 h-5 text-secondary" />
                Voice Complaint
              </h3>
              <button className="w-full py-4 rounded-xl bg-gradient-to-r from-secondary/10 to-primary/10 border border-secondary/30 hover:border-secondary/50 transition-all flex items-center justify-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <span className="font-medium">Record Voice Message</span>
              </button>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                Our AI will transcribe and analyze your voice complaint
              </p>
            </div>

            {/* AI Analysis Preview */}
            <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border border-primary/30 p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                AI Live Analysis
              </h3>

              {isAnalyzing ? (
                <div className="space-y-4">
                  {['Analyzing Ticket...', 'Detecting Sentiment...', 'Assigning Team...'].map(
                    (text, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.3 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-white/5"
                      >
                        <Loader2 className="w-5 h-5 text-primary animate-spin" />
                        <span className="text-sm">{text}</span>
                      </motion.div>
                    )
                  )}
                </div>
              ) : aiAnalysis ? (
                <div className="space-y-4">
                  {/* Category */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Predicted Category</span>
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                    <div className="text-lg font-semibold">{aiAnalysis.category}</div>
                    <div className="text-xs text-success mt-1">
                      {aiAnalysis.confidence}% confidence
                    </div>
                  </div>

                  {/* Priority */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Predicted Priority</span>
                      <TrendingUp className="w-4 h-4 text-destructive" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-destructive/10 text-destructive text-sm border border-destructive/20">
                        {aiAnalysis.priority}
                      </span>
                    </div>
                  </div>

                  {/* Sentiment */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Sentiment</span>
                      <Heart className="w-4 h-4 text-warning" />
                    </div>
                    <div className="text-lg font-semibold">{aiAnalysis.sentiment}</div>
                    <div className="w-full h-2 bg-white/10 rounded-full mt-2">
                      <div className="h-full w-3/4 bg-gradient-to-r from-warning to-destructive rounded-full"></div>
                    </div>
                  </div>

                  {/* Assigned Team */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Assigned Team</span>
                      <AlertCircle className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-lg font-semibold">{aiAnalysis.assignedTeam}</div>
                  </div>

                  {/* SLA Estimate */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Est. Response Time</span>
                      <Clock className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="text-lg font-semibold">{aiAnalysis.estimatedSLA}</div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground">
                    Start typing to see AI predictions
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex items-center justify-center"
        >
          <button className="px-12 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-2xl hover:shadow-primary/50 transition-all flex items-center gap-3 group">
            <span>Submit Ticket</span>
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </button>
        </motion.div>
      </main>
    </div>
  );
}
