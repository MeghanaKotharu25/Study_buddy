'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Mic,
  Sparkles,
  Users,
  Brain,
  BookOpen,
  Target,
  MessageCircle,
  Zap,
  TrendingUp,
  Award,
} from 'lucide-react';
import Header from '@/components/Header';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#C8BCB3] dark:bg-dark-900 overflow-hidden font-sans selection:bg-black selection:text-white">
      <Header />

      {/* ── Hero Section ── */}
      <section className="relative pt-40 pb-32 px-6 flex flex-col items-center justify-center min-h-[90vh]">
        {/* Decorative floating elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute top-32 left-[15%] text-4xl font-light text-dark-900/40 pointer-events-none"
        >
          +
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute top-48 right-[15%] text-5xl font-light text-dark-900/40 pointer-events-none"
        >
          +
        </motion.div>

        {/* App name */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-[12vw] md:text-[160px] leading-none font-medium tracking-tighter text-[#4a3b2a] dark:text-[#f8f6f3] text-center mb-6"
        >
          Study Buddy
        </motion.h1>

        {/* Tagline pill */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="relative z-10 mb-8"
        >
          <div className="bg-[#A89B93] text-[#2a2a2a] px-10 py-3.5 rounded-full text-lg font-semibold shadow-2xl border border-black/5 flex items-center gap-3">
            <Brain className="w-5 h-5" />
            Your AI-Powered Study Partner — Learn, Revise, Excel
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <Link
            href="/subjects"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#8B6F47] text-white rounded-full text-lg font-bold shadow-2xl hover:bg-[#6f5839] hover:scale-105 transition-all duration-300"
          >
            Start Studying
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white/20 text-[#2a2a2a] dark:text-white rounded-full text-lg font-semibold border border-black/10 dark:border-white/10 hover:scale-105 transition-all duration-300"
          >
            View Dashboard
          </Link>
        </motion.div>
      </section>

      {/* ── Why Study Buddy Works ── */}
      <section id="features" className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-dark-900 mb-4">Why Study Buddy Works</h2>
            <p className="text-xl text-dark-500 max-w-2xl mx-auto">
              AI-driven study sessions that adapt to your subject, pace and learning style
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Mic className="w-8 h-8" />,
                title: 'Voice-First Study',
                description: 'Speak your doubts naturally and get clear explanations — like a real teacher',
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: 'Adaptive AI Teacher',
                description: 'AI that tracks your weak topics and adjusts difficulty in real-time',
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: 'Exam-Ready Focus',
                description: 'Covers high-yield topics, patterns and concise exam answers',
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Viva Simulation',
                description: 'Rapid-fire Q&A sessions that prepare you for oral exams and interviews',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 card-hover"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-2">{feature.title}</h3>
                <p className="text-dark-500">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Study Modes Showcase ── */}
      <section id="modes" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="text-4xl font-bold text-dark-900 mb-4">
                Multiple Ways to Study
              </h2>
              <p className="text-xl text-dark-500">
                Pick the right mode for your goal — from concept learning to viva practice
              </p>
            </div>
            <Link
              href="/study-mode"
              className="hidden md:flex items-center gap-2 text-primary-500 font-semibold hover:gap-3 transition-all"
            >
              Explore Modes <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '📚', title: 'Learn a Concept', desc: 'Structured explanations with examples', tag: 'Beginner' },
              { icon: '🎯', title: 'Exam Preparation', desc: 'High-yield topics and concise answers', tag: 'Popular' },
              { icon: '🎤', title: 'Viva Practice', desc: 'Rapid-fire Q&A for oral exams', tag: 'Advanced' },
              { icon: '✏️', title: 'Practice Questions', desc: 'Problem-solving with AI feedback', tag: 'All Levels' },
              { icon: '🔁', title: 'Revise Weak Topics', desc: 'Target your weakest areas first', tag: 'Smart' },
              { icon: '❓', title: 'Doubt Solving', desc: 'Instant answers to specific doubts', tag: 'On Demand' },
            ].map((mode, index) => (
              <Link href="/study-mode" key={mode.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 p-6 cursor-pointer card-hover shadow-xl"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-3xl">{mode.icon}</span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-primary-50 text-primary-600 border border-primary-100">
                      {mode.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-dark-900 mb-1">{mode.title}</h3>
                  <p className="text-dark-500 text-sm">{mode.desc}</p>
                  <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social proof ── */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-dark-900 mb-4">Student Success Stories</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Ananya Sharma',
                role: 'B.Tech CSE, 3rd Year',
                quote:
                  'I used Study Buddy for my OS viva and scored the highest in my batch. The viva interviewer mode is incredibly realistic!',
              },
              {
                name: 'Rohan Mehta',
                role: 'Gate 2025 Aspirant',
                quote:
                  'The exam-focused coach mode helped me cover DBMS and CN in record time. It only teaches what matters for exams.',
              },
              {
                name: 'Priya Nair',
                role: 'MCA Student',
                quote:
                  'The weak topics feature is genius. It remembered my mistakes from last week and made me revise them automatically.',
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
              >
                <p className="text-dark-600 mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-dark-900">{testimonial.name}</p>
                    <p className="text-sm text-dark-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary-500 to-primary-800 rounded-3xl p-12 text-center text-white"
          >
            <Award className="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h2 className="text-4xl font-bold mb-4">Ready to study smarter?</h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of students who are acing exams with their personal AI study partner
            </p>
            <Link
              href="/subjects"
              className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-white/90 transition-colors"
            >
              Start Studying for Free <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <BookOpen className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-dark-900">Study Buddy</span>
          </div>
          <p className="text-dark-500 text-sm">
            © 2026 Study Buddy. Your AI-powered academic companion.
          </p>
        </div>
      </footer>
    </div>
  );
}
