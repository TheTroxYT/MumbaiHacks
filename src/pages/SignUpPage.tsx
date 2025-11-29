import { motion } from 'motion/react';
import { Brain, Heart, ArrowRight, User, Mail, Lock, FileText } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useState } from 'react';

export function SignUpPage() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('student');
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    bio: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to assessment page
    navigate('/assessment');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 via-indigo-700 to-coral-600 relative overflow-hidden">
      {/* Animated background circles */}
      <motion.div 
        className="absolute top-20 left-10 w-96 h-96 bg-teal-400/40 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-coral-400/50 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.6, 0.4, 0.6],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cream-100/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Header */}
      <header className="relative z-10 px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-coral-400 to-coral-600 rounded-xl flex items-center justify-center shadow-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-white text-xl">MindMate</span>
            </motion.div>
          </Link>

          <motion.div 
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/login">
              <button className="text-cream-100 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/10">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="bg-cream-50 text-slate-900 px-5 py-2 rounded-lg hover:bg-cream-100 transition-all hover:shadow-lg">
                Sign Up
              </button>
            </Link>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-80px)] px-6 py-8">
        <div className="max-w-lg w-full">
          {/* Welcome Section */}
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl mb-4 shadow-2xl"
              whileHover={{ scale: 1.1, rotate: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Heart className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-white text-4xl mb-2">Join MindMate</h1>
            <p className="text-cream-100">Create your account to start your mental health journey</p>
          </motion.div>

          {/* Sign Up Form */}
          <motion.div
            className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-white text-2xl mb-2">Create Account</h2>
            <p className="text-cream-100/80 mb-6">Fill in your information to get started</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* User Type Selection */}
              <div>
                <label className="text-cream-100 block mb-3">I am a</label>
                <div className="flex gap-4">
                  <motion.button
                    type="button"
                    onClick={() => setUserType('student')}
                    className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all flex items-center gap-2 justify-center ${
                      userType === 'student'
                        ? 'bg-teal-400/20 border-teal-400 text-white'
                        : 'bg-white/5 border-white/20 text-cream-100'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <User className="w-4 h-4" />
                    Student
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => setUserType('counselor')}
                    className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all flex items-center gap-2 justify-center ${
                      userType === 'counselor'
                        ? 'bg-coral-400/20 border-coral-400 text-white'
                        : 'bg-white/5 border-white/20 text-cream-100'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Heart className="w-4 h-4" />
                    Counselor
                  </motion.button>
                </div>
              </div>

              {/* Full Name & Username in Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-cream-100 block mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="text-cream-100 block mb-2">Username</label>
                  <input
                    type="text"
                    placeholder="johndoe"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-cream-100 block mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="email"
                    placeholder="hello@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Password & Confirm Password in Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-cream-100 block mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-cream-100 block mb-2">Confirm</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-cream-100 block mb-2">
                  Bio (Optional)
                  <span className="text-white/40 ml-2">Tell us about yourself</span>
                </label>
                <div className="relative">
                  <FileText className="absolute left-4 top-4 w-5 h-5 text-white/40" />
                  <textarea
                    placeholder="Share a bit about yourself and your mental health journey..."
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    rows={3}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all resize-none"
                  />
                </div>
              </div>

              {/* Buttons - Repositioned side by side */}
              <div className="flex gap-4 pt-2">
                <motion.button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-coral-400 to-coral-600 text-white py-4 rounded-xl shadow-lg hover:shadow-coral-500/50 transition-all flex items-center justify-center gap-2 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Create Account
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <Link to="/login" className="flex-1">
                  <motion.button
                    type="button"
                    className="w-full bg-white/5 backdrop-blur-sm text-cream-100 py-4 rounded-xl border-2 border-white/20 hover:bg-white/10 hover:border-white/30 transition-all flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Sign In Instead
                  </motion.button>
                </Link>
              </div>
            </form>

            <p className="text-center text-cream-100/60 text-sm mt-6">
              By creating an account, you agree to our{' '}
              <button className="text-teal-400 hover:text-teal-300 transition-colors">
                Terms of Service
              </button>
              {' '}and{' '}
              <button className="text-teal-400 hover:text-teal-300 transition-colors">
                Privacy Policy
              </button>
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
