import { Link } from 'react-router';
import { Sparkles, Mail, ArrowLeft, Lock } from 'lucide-react';
import { motion } from 'motion/react';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Illustration */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 p-12 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10"></div>
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-lg text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Lock className="w-9 h-9 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Don't worry, we've got you covered</h1>
          <p className="text-lg text-muted-foreground">
            Password recovery is quick and secure. We'll send you a reset link to get you back in action.
          </p>
        </div>
      </motion.div>

      {/* Right Side - Forgot Password Form */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-center p-8 lg:p-12"
      >
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">SmartDesk AI</span>
            </div>
          </div>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to login
          </Link>

          <h2 className="text-3xl font-bold mb-2">Forgot your password?</h2>
          <p className="text-muted-foreground mb-8">
            No worries! Enter your email and we'll send you a reset link.
          </p>

          <form className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-medium hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              Send Reset Link
            </button>
          </form>

          {/* Additional Help */}
          <div className="mt-8 p-6 rounded-xl bg-white/5 border border-white/10">
            <h3 className="font-semibold mb-2">Need more help?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              If you're having trouble resetting your password, contact our support team.
            </p>
            <a href="#" className="text-sm text-primary hover:underline">
              Contact Support →
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
