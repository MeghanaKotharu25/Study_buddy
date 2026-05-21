'use client';

import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, GraduationCap } from 'lucide-react';
import Header from '@/components/Header';
import { TEACHING_STYLES } from '@/lib/constants/teachingStyles';
import { SUBJECTS } from '@/lib/constants/subjects';
import { STUDY_MODES } from '@/lib/constants/studyModes';

function TeachingStyleContent() {
  const searchParams = useSearchParams();
  const subjectId = searchParams.get('subject') || localStorage.getItem('selectedSubject') || 'programming';
  const modeId = searchParams.get('mode') || localStorage.getItem('selectedStudyMode') || 'learn-concept';

  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const mode = STUDY_MODES.find((m) => m.id === modeId);

  const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelectedStyleId(id);
    localStorage.setItem('selectedTeachingStyle', id);
    // Keep backward-compat key so /learn still works
    localStorage.setItem('selectedPersonality', id);
  };

  const selectedStyle = TEACHING_STYLES.find((ts) => ts.id === selectedStyleId) ?? null;

  return (
    <div className="min-h-screen bg-dark-900 dark pt-20">
      <Header />

      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-dark-900 via-dark-900 to-primary-900/20 pointer-events-none" />

      <main className="relative pt-24 pb-36 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm text-primary-400 font-semibold uppercase tracking-widest">
                Step 3 of 3
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your{' '}
              <span className="gradient-text">Teaching Style</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              {subject && mode
                ? `${subject.emoji} ${subject.name} · ${mode.icon} ${mode.title} — Now pick how your AI teacher should engage with you.`
                : 'Every learner needs a different approach. Choose the teaching style that fits you today.'}
            </p>
          </motion.div>

          {/* Style Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEACHING_STYLES.map((style, index) => {
              const isSelected = selectedStyleId === style.id;
              return (
                <motion.div
                  key={style.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08 }}
                  onClick={() => handleSelect(style.id)}
                  className={`glass rounded-2xl p-5 cursor-pointer transition-all card-hover ${
                    isSelected ? 'card-selected' : 'hover:border-white/20'
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-full aspect-[4/3] rounded-xl bg-gradient-to-br ${style.avatarBg} mb-4 flex flex-col items-center justify-center relative overflow-hidden`}
                  >
                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl">
                      {style.traits[0]}
                    </div>
                    <span className="absolute bottom-3 right-3 text-2xl">{style.traits[1]}</span>

                    {isSelected && (
                      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center">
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

                  {/* Info */}
                  <h3 className="text-lg font-bold text-white mb-1">{style.name}</h3>
                  <p className="text-sm text-gray-400 mb-1 font-medium">{style.subtitle}</p>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">{style.description}</p>

                  {/* Tone & bestFor */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center gap-2 text-gray-400">
                      <span className="text-primary-400 font-semibold">Tone:</span>
                      <span>{style.tone}</span>
                    </div>
                    <div className="flex items-start gap-2 text-gray-400">
                      <span className="text-green-400 font-semibold flex-shrink-0">Best for:</span>
                      <span>{style.bestFor}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 text-center text-sm text-gray-500"
          >
            ✨ Your AI teacher will adapt its style over time based on your responses and understanding
          </motion.p>
        </div>
      </main>

      {/* Sticky Bottom Bar */}
      {selectedStyle && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-0 left-0 right-0 bg-dark-800/95 backdrop-blur-lg border-t border-white/10 px-6 py-4 z-50"
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedStyle.avatarBg} flex items-center justify-center text-xl`}
              >
                {selectedStyle.traits[0]}
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Teaching Style</p>
                <p className="text-lg font-bold text-white">
                  {selectedStyle.name}{' '}
                  <span className="text-gray-400 font-normal">· {selectedStyle.subtitle}</span>
                </p>
              </div>
            </div>
            <Link
              href={`/learn?subject=${subjectId}&mode=${modeId}&style=${selectedStyle.id}`}
              className="btn-primary px-8 py-3 flex items-center gap-2"
            >
              Start Study Session <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function TeachingStylePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-dark-900 flex items-center justify-center text-white">
          Loading...
        </div>
      }
    >
      <TeachingStyleContent />
    </Suspense>
  );
}
