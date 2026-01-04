import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Trophy, TrendingUp, Target, Calendar } from 'lucide-react';
import { LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Load student data from localStorage
    const sessions = JSON.parse(localStorage.getItem('2master_sessions') || '[]');
    const userSessions = sessions.filter(s => s.userId === user.id);
    
    // Calculate stats
    const latestSession = userSessions[userSessions.length - 1];
    const avgScore = userSessions.length > 0 
      ? userSessions.reduce((sum, s) => sum + s.overall_score, 0) / userSessions.length 
      : 0;

    setStats({
      cefrBand: latestSession?.cefr_band || 'B1',
      totalSessions: userSessions.length,
      avgScore: Math.round(avgScore),
      streak: 7,
      skillScores: [
        { skill: 'Speaking', score: latestSession?.pronunciation_score || 75 },
        { skill: 'Listening', score: 80 },
        { skill: 'Reading', score: 85 },
        { skill: 'Writing', score: 70 },
      ],
      subScores: [
        { name: 'Pronunciation', score: latestSession?.pronunciation_score || 75 },
        { name: 'Fluency', score: latestSession?.fluency_score || 80 },
        { name: 'Grammar', score: latestSession?.grammar_score || 85 },
        { name: 'Vocabulary', score: latestSession?.vocabulary_score || 78 },
        { name: 'Coherence', score: latestSession?.coherence_score || 82 },
      ],
      progressData: userSessions.slice(-12).map((s, i) => ({
        session: i + 1,
        score: s.overall_score
      }))
    });
  }, [user]);

  if (!stats) return <div>Loading...</div>;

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
          Here's your learning progress
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-[#1E3A8A]" />
            </div>
            <div 
              className="px-3 py-1 rounded-full text-white text-sm font-semibold"
              style={{ backgroundColor: getBandColor(stats.cefrBand) }}
            >
              {stats.cefrBand}
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            CEFR Level
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Current proficiency
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#F97316] bg-opacity-10 flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-[#F97316]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.avgScore}%
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Average score
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center mb-4">
            <Target className="w-6 h-6 text-[#1E3A8A]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.totalSessions}
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Total sessions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#F97316] bg-opacity-10 flex items-center justify-center mb-4">
            <Calendar className="w-6 h-6 text-[#F97316]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.streak} days
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Learning streak
          </p>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Radar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Skill Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={stats.skillScores}>
              <PolarGrid />
              <PolarAngleAxis dataKey="skill" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name="Score" dataKey="score" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Sub-scores Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Speaking Sub-Scores
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.subScores}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="score" fill="#F97316" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Progress Line Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Progress Over Time
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={stats.progressData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="session" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#1E3A8A" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default StudentDashboard;