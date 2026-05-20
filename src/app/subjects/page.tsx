'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, BookOpen, Flame, ExternalLink, MonitorPlay, FileText, MessageSquare, Wrench } from 'lucide-react';
import Header from '@/components/Header';
import { SUBJECTS, DIFFICULTY_COLORS, type DifficultyLevel } from '@/lib/constants/subjects';

type FilterType = 'All' | 'Beginner Friendly' | 'Intermediate' | 'Advanced';

export default function SubjectsPage() {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('All');

  const selectedSubject = SUBJECTS.find((s) => s.id === selectedSubjectId) ?? null;

  const filtered = SUBJECTS.filter((s) => {
    if (filter === 'All') return true;
    return s.difficulty === (filter as DifficultyLevel);
  });

  const handleSelect = (id: string) => {
    setSelectedSubjectId(id);
    localStorage.setItem('selectedSubject', id);
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'course': return <MonitorPlay className="w-3.5 h-3.5" />;
      case 'book': return <BookOpen className="w-3.5 h-3.5" />;
      case 'paper': return <FileText className="w-3.5 h-3.5" />;
      case 'discussion': return <MessageSquare className="w-3.5 h-3.5" />;
      case 'tool': return <Wrench className="w-3.5 h-3.5" />;
      default: return <ExternalLink className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 dark pt-20">
      <Header />

      <main className="pt-24 pb-36 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-amber-500 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm text-primary-400 font-semibold uppercase tracking-widest">
                Step 1 of 3
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Subject
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Pick the subject you want to study today. Your AI teacher will
              tailor the session to your subject and learning goals.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            {(['All', 'Beginner Friendly', 'Intermediate', 'Advanced'] as FilterType[]).map(
              (f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all text-sm ${
                    filter === f
                      ? 'bg-primary-500 text-white shadow-glow-sm'
                      : 'bg-dark-800 text-gray-400 hover:bg-dark-700 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              )
            )}
          </motion.div>

          {/* Subject Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((subject, index) => {
              const isSelected = selectedSubjectId === subject.id;
              return (
                <motion.div
                  key={subject.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.04 }}
                  onClick={() => handleSelect(subject.id)}
                  className={`glass rounded-2xl p-5 cursor-pointer transition-all card-hover relative overflow-hidden ${
                    isSelected ? 'card-selected' : 'hover:border-white/20'
                  }`}
                >
                  {/* Gradient accent top bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${subject.color}`} />

                  {/* Emoji & Name */}
                  <div className="flex items-start justify-between mb-4 mt-2">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{subject.emoji}</span>
                      <h3 className="text-lg font-bold text-white leading-tight">
                        {subject.name}
                      </h3>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Difficulty badge */}
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mb-3 ${
                      DIFFICULTY_COLORS[subject.difficulty]
                    }`}
                  >
                    {subject.difficulty}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                    {subject.description}
                  </p>

                  {/* Progress placeholder */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Progress</span>
                      <span className="text-gray-500 font-medium">0%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-bar-fill" style={{ width: '0%' }} />
                    </div>
                  </div>

                  {/* Key topics */}
                  <div className="space-y-1.5">
                    {subject.topics.slice(0, 3).map((topic) => (
                      <div key={topic} className="flex items-center gap-2 text-sm text-gray-300">
                        <Flame className="w-3.5 h-3.5 text-primary-400 flex-shrink-0" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>

                  {/* Resources */}
                  {subject.resources && subject.resources.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Recommended Resources</span>
                      {subject.resources.slice(0, 3).map((res) => (
                        <a
                          key={res.title}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start gap-2 text-xs text-primary-300 hover:text-primary-200 transition-colors group/link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="mt-0.5 opacity-70 group-hover/link:opacity-100 flex-shrink-0">
                            {getResourceIcon(res.type)}
                          </div>
                          <span className="leading-tight flex-1 line-clamp-2">{res.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar */}
      {selectedSubject && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-0 left-0 right-0 bg-dark-800/95 backdrop-blur-lg border-t border-white/10 px-6 py-4 z-50"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-3xl">{selectedSubject.emoji}</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Selected Subject</p>
                <p className="text-lg font-bold text-white">{selectedSubject.name}</p>
              </div>
            </div>
            <Link
              href={`/study-mode?subject=${selectedSubject.id}`}
              className="btn-primary px-6 py-3 flex items-center gap-2"
            >
              Choose Study Mode <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
