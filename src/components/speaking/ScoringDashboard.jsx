import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ScoringDashboard = ({ scores }) => {
  const { user } = useAuth();

  useEffect(() => {
    // Save session to localStorage
    const sessions = JSON.parse(localStorage.getItem('2master_sessions') || '[]');
    sessions.push({
      id: Date.now().toString(),
      userId: user.id,
      type: 'speaking',
      date: new Date().toISOString(),
      ...scores
    });
    localStorage.setItem('2master_sessions', JSON.stringify(sessions));
  }, [scores, user]);

  const getBandColor = (band) => {
    const colors = {
      'A1': '#EF4444',
      'A2': '#F97316',
      'B1': '#F59E0B',
      'B2': '#10B981',
      'C1': '#3B82F6',
      'C2': '#8B5CF6'
    };
    return colors[band] || '#6B7280';
  };

  const subScoresData = [
    { name: 'Pronunciation', score: scores.pronunciation_score },
    { name: 'Fluency', score: scores.fluency_score },
    { name: 'Grammar', score: scores.grammar_score },
    { name: 'Vocabulary', score: scores.vocabulary_score },
    { name: 'Coherence', score: scores.coherence_score }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Your Speaking Analysis
            </h2>
            <p className="text-gray-600" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Overall Score: {scores.overall_score}%
            </p>
          </div>
          <div 
            className="px-6 py-3 rounded-full text-white text-2xl font-bold"
            style={{ backgroundColor: getBandColor(scores.cefr_band) }}
          >
            {scores.cefr_band}
          </div>
        </div>
      </motion.div>

      {/* Transcript */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Transcript
        </h3>
        <p className="text-gray-700 leading-relaxed" style={{ fontFamily: 'Raleway, sans-serif' }}>
          {scores.transcript}
        </p>
      </motion.div>

      {/* Test Scores */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Equivalent Test Scores
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">IELTS</p>
            <p className="text-2xl font-semibold text-[#1E3A8A]">{scores.ielts_band}</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">PTE</p>
            <p className="text-2xl font-semibold text-[#F97316]">{scores.pte_band}</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">TOEFL</p>
            <p className="text-2xl font-semibold text-[#1E3A8A]">{scores.toefl_toeic_estimates.toefl}</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">TOEIC</p>
            <p className="text-2xl font-semibold text-[#F97316]">{scores.toefl_toeic_estimates.toeic}</p>
          </div>
        </div>
      </motion.div>

      {/* Sub-scores Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Detailed Analysis
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={subScoresData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="score" fill="#1E3A8A" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default ScoringDashboard;