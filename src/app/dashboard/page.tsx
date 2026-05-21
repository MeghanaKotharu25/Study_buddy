'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  BookOpen,
  Flame,
  Target,
  Clock,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Zap,
  Brain,
  ChevronRight,
  Calendar,
  Award,
} from 'lucide-react';
import Header from '@/components/Header';
import { SUBJECTS } from '@/lib/constants/subjects';
import { TEACHING_STYLES } from '@/lib/constants/teachingStyles';
import { STUDY_MODES } from '@/lib/constants/studyModes';

// ─── Mock data (replace with real data from sessionStore when ready) ─────────
const MOCK_RECENT_SESSIONS = [
  {
    id: '1',
    subject: 'data-structures',
    mode: 'practice-questions',
    style: 'friendly-mentor',
    duration: 28,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    score: 78,
  },
  {
    id: '2',
    subject: 'operating-systems',
    mode: 'learn-concept',
    style: 'conceptual-explainer',
    duration: 42,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    score: 85,
  },
  {
    id: '3',
    subject: 'dbms',
    mode: 'viva-practice',
    style: 'viva-interviewer',
    duration: 15,
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    score: 62,
  },
];

const MOCK_WEAK_TOPICS = [
  { subject: 'Operating Systems', topic: 'Deadlock Detection Algorithms' },
  { subject: 'DBMS', topic: 'B+ Tree Indexing' },
  { subject: 'Data Structures', topic: 'Dijkstra vs Bellman-Ford' },
  { subject: 'Computer Networks', topic: 'TCP Congestion Control' },
];

const MOCK_SUBJECT_PROGRESS = [
  { id: 'data-structures', progress: 64 },
  { id: 'operating-systems', progress: 41 },
  { id: 'dbms', progress: 35 },
  { id: 'computer-networks', progress: 20 },
];

// ─── helpers ──────────────────────────────────────────────────────────────────
function formatRelativeDate(date: Date): string {
  const diff = Math.floor((Date.now() - date.getTime()) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return `${diff} days ago`;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [streak] = useState(4);
  const [totalSessions] = useState(17);
  const [avgScore] = useState(74);

  const [lastSubjectId, setLastSubjectId] = useState<string | null>(null);

  useEffect(() => {
    setLastSubjectId(localStorage.getItem('selectedSubject'));
  }, []);

  const lastSubject = SUBJECTS.find((s) => s.id === lastSubjectId) ?? SUBJECTS[0];

  return (
    <div className="min-h-screen bg-dark-900 dark pt-20">
      <Header />

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">

          {/* ── Welcome banner ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Study Dashboard 📊
              </h1>
              <p className="text-gray-400 text-lg">
                Track your progress, revisit weak topics and keep your streak alive.
              </p>
            </div>
            <Link
              href="/subjects"
              className="btn-primary px-6 py-3 flex items-center gap-2 self-start md:self-auto"
            >
              New Study Session <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* ── Stat cards ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {[
              {
                icon: <Flame className="w-6 h-6" />,
                label: 'Current Streak',
                value: `${streak} days`,
                color: 'from-orange-500 to-red-500',
                sub: streak >= 3 ? '🔥 Keep it up!' : 'Start a streak today',
              },
              {
                icon: <BookOpen className="w-6 h-6" />,
                label: 'Total Sessions',
                value: totalSessions,
                color: 'from-blue-500 to-indigo-500',
                sub: 'Lifetime sessions',
              },
              {
                icon: <Target className="w-6 h-6" />,
                label: 'Avg. Score',
                value: `${avgScore}%`,
                color: 'from-emerald-500 to-teal-500',
                sub: avgScore >= 80 ? 'Great performance' : 'Room to improve',
              },
              {
                icon: <AlertTriangle className="w-6 h-6" />,
                label: 'Weak Topics',
                value: MOCK_WEAK_TOPICS.length,
                color: 'from-yellow-500 to-amber-500',
                sub: 'Need revision',
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                className="stat-card"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3 shadow-lg`}
                >
                  {stat.icon}
                </div>
                <p className="text-2xl font-bold text-white mb-0.5">{stat.value}</p>
                <p className="text-sm font-medium text-gray-300">{stat.label}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* ── Learning Insights ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid lg:grid-cols-4 gap-6 mb-10"
          >
            <div className="lg:col-span-3 glass rounded-3xl p-8 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="relative z-10">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary-400" />
                        Subject Mastery Breakdown
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-8">
                        {MOCK_SUBJECT_PROGRESS.map((sp, i) => {
                             const subj = SUBJECTS.find((s) => s.id === sp.id);
                             return (
                                <div key={sp.id} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl">{subj?.emoji}</span>
                                            <span className="text-sm font-medium text-gray-300">{subj?.name}</span>
                                        </div>
                                        <span className="text-xs font-bold text-primary-400">{sp.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${sp.progress}%` }}
                                            transition={{ duration: 1, delay: 0.3 + (i * 0.1) }}
                                            className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full shadow-glow-sm"
                                        />
                                    </div>
                                </div>
                             )
                        })}
                    </div>
                </div>
            </div>

            <div className="glass rounded-3xl p-8 border border-white/5 bg-gradient-to-br from-primary-500/5 to-transparent flex flex-col justify-between">
                <div>
                    <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-yellow-400" />
                        Quick Recommendation
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Based on your recent performance, we recommend a 15-minute <strong>Viva Session</strong> on <strong>Operating Systems</strong> to solidify your knowledge.
                    </p>
                </div>
                <Link
                    href="/learn?subject=operating-systems&mode=viva-practice"
                    className="mt-6 btn-primary py-3 text-sm flex items-center justify-center gap-2"
                >
                    Start Recommended <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
          </motion.div>

          {/* ── Main two-column layout ── */}
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Left column (2/3) */}
            <div className="lg:col-span-2 space-y-8">

              {/* Recent study sessions */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary-400" />
                    Recent Sessions
                  </h2>
                  <Link href="/learn" className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1">
                    View all <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {MOCK_RECENT_SESSIONS.map((session) => {
                    const subj = SUBJECTS.find((s) => s.id === session.subject);
                    const style = TEACHING_STYLES.find((ts) => ts.id === session.style);
                    const mode = STUDY_MODES.find((m) => m.id === session.mode);
                    return (
                      <div key={session.id} className="glass rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="text-2xl">{subj?.emoji}</span>
                          <div>
                            <p className="font-semibold text-white text-sm">{subj?.name}</p>
                            <p className="text-xs text-gray-400">
                              {mode?.icon} {mode?.title} · {style?.name}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-5 text-sm">
                          <div className="text-center hidden sm:block">
                            <p className="font-bold text-white">{session.score}%</p>
                            <p className="text-xs text-gray-500">Score</p>
                          </div>
                          <div className="text-center hidden sm:block">
                            <p className="font-bold text-white">{session.duration}m</p>
                            <p className="text-xs text-gray-500">Duration</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-400">{formatRelativeDate(session.date)}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.section>

              {/* Subject progress */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-primary-400" />
                  Subject Progress
                </h2>

                <div className="space-y-4">
                  {MOCK_SUBJECT_PROGRESS.map((sp) => {
                    const subj = SUBJECTS.find((s) => s.id === sp.id);
                    return (
                      <div key={sp.id} className="glass rounded-xl px-5 py-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{subj?.emoji}</span>
                            <span className="font-medium text-white text-sm">{subj?.name}</span>
                          </div>
                          <span className="text-sm font-bold text-white">{sp.progress}%</span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-bar-fill"
                            style={{ width: `${sp.progress}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.section>
            </div>

            {/* Right column (1/3) */}
            <div className="space-y-6">

              {/* Quick actions */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-primary-400" />
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  {[
                    {
                      label: 'Continue Studying',
                      icon: '▶️',
                      href: `/learn?subject=${lastSubject.id}`,
                      desc: `Resume ${lastSubject.name}`,
                    },
                    {
                      label: 'Revise Weak Topics',
                      icon: '🔁',
                      href: `/study-mode?subject=${lastSubject.id}`,
                      desc: `${MOCK_WEAK_TOPICS.length} topics flagged`,
                    },
                    {
                      label: 'Start Viva Practice',
                      icon: '🎤',
                      href: `/teaching-style?subject=${lastSubject.id}&mode=viva-practice`,
                      desc: 'Rapid-fire Q&A mode',
                    },
                    {
                      label: 'Quick Summary',
                      icon: '⚡',
                      href: `/learn?subject=${lastSubject.id}&mode=quick-summary`,
                      desc: 'Get a topic summary',
                    },
                  ].map((action) => (
                    <Link
                      key={action.label}
                      href={action.href}
                      className="glass rounded-xl px-4 py-3.5 flex items-center gap-3 hover:border-white/20 transition-all group block"
                    >
                      <span className="text-xl">{action.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white text-sm group-hover:text-primary-400 transition-colors">
                          {action.label}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{action.desc}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-primary-400 transition-colors" />
                    </Link>
                  ))}
                </div>
              </motion.section>

              {/* Weak topics */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                  <Brain className="w-5 h-5 text-yellow-400" />
                  Weak Topics
                </h2>
                <div className="space-y-2">
                  {MOCK_WEAK_TOPICS.map((wt) => (
                    <div
                      key={wt.topic}
                      className="glass rounded-xl px-4 py-3 flex items-start gap-3"
                    >
                      <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-white">{wt.topic}</p>
                        <p className="text-xs text-gray-500">{wt.subject}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Revision reminder */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-2xl p-5 border border-primary-500/20"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Calendar className="w-5 h-5 text-primary-400" />
                  <h3 className="font-bold text-white">Revision Reminder</h3>
                </div>
                <p className="text-sm text-gray-400 mb-4">
                  You haven&apos;t revised <strong className="text-white">DBMS Normalization</strong> in 5
                  days. Spaced repetition suggests reviewing it today.
                </p>
                <Link
                  href="/learn?subject=dbms&mode=revise-weak-topics"
                  className="btn-primary text-sm px-4 py-2.5 flex items-center gap-2 justify-center"
                >
                  Revise Now <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.section>

              {/* Achievement */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="glass rounded-2xl p-5 bg-gradient-to-br from-primary-500/10 to-amber-500/5 border border-primary-500/20"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <p className="font-bold text-white text-sm">Achievement Unlocked</p>
                </div>
                <p className="text-2xl mb-1">🔥 4-Day Streak!</p>
                <p className="text-xs text-gray-400">Keep going — 3 more days for the Week Warrior badge.</p>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
