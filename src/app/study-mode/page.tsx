'use client';

import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Layers } from 'lucide-react';
import Header from '@/components/Header';
import { STUDY_MODES } from '@/lib/constants/studyModes';
import { SUBJECTS } from '@/lib/constants/subjects';

function StudyModeContent() {
  const searchParams = useSearchParams();
  const subjectId = searchParams.get('subject') || localStorage.getItem('selectedSubject') || 'programming';
  const subject = SUBJECTS.find((s) => s.id === subjectId);

  const [selectedModeId, setSelectedModeId] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelectedModeId(id);
    localStorage.setItem('selectedStudyMode', id);
  };

  const selectedMode = STUDY_MODES.find((m) => m.id === selectedModeId) ?? null;

  return (
    <div className="min-h-screen bg-dark-900 dark pt-20">
      <Header />

      <main className="pt-24 pb-36 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm text-primary-400 font-semibold uppercase tracking-widest">
                Step 2 of 3
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How Do You Want to Study?
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              {subject
                ? `You selected ${subject.emoji} ${subject.name}. Now choose how you want to approach today's session.`
                : 'Choose the study mode that matches your goal for this session.'}
            </p>
          </motion.div>

          {/* Study Mode Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {STUDY_MODES.map((mode, index) => {
              const isSelected = selectedModeId === mode.id;
              return (
                <motion.div
                  key={mode.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.07 }}
                  onClick={() => handleSelect(mode.id)}
                  className={`glass rounded-2xl p-5 cursor-pointer transition-all card-hover relative ${
                    isSelected ? 'card-selected' : 'hover:border-white/20'
                  }`}
                >
                  {/* Badge */}
                  {mode.badge && (
                    <span className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full bg-primary-500/20 text-primary-400 border border-primary-500/30">
                      {mode.badge}
                    </span>
                  )}

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${mode.color} flex items-center justify-center mb-4 text-2xl shadow-lg`}
                  >
                    {mode.icon}
                  </div>

                  {/* Title */}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-white pr-2">{mode.title}</h3>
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

                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">{mode.description}</p>

                  {/* Recommended for */}
                  <div className="flex items-start gap-2 text-xs text-gray-500">
                    <span className="mt-0.5">✅</span>
                    <span className="italic">{mode.recommendedFor}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar */}
      {selectedMode && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-0 left-0 right-0 bg-dark-800/95 backdrop-blur-lg border-t border-white/10 px-6 py-4 z-50"
        >
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-3xl">{selectedMode.icon}</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Study Mode</p>
                <p className="text-lg font-bold text-white">{selectedMode.title}</p>
              </div>
            </div>
            <Link
              href={`/teaching-style?subject=${subjectId}&mode=${selectedMode.id}`}
              className="btn-primary px-6 py-3 flex items-center gap-2"
            >
              Choose Teaching Style <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function StudyModePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-dark-900 flex items-center justify-center text-white">
          Loading...
        </div>
      }
    >
      <StudyModeContent />
    </Suspense>
  );
}
