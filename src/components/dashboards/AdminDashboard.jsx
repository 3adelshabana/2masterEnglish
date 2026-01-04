import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Settings, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('2master_users') || '[]');
    const sessions = JSON.parse(localStorage.getItem('2master_sessions') || '[]');

    setStats({
      totalUsers: users.length,
      students: users.filter(u => u.role === 'student').length,
      instructors: users.filter(u => u.role === 'instructor').length,
      totalSessions: sessions.length,
    });
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
          System overview and management
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-[#1E3A8A]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.totalUsers}
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Total users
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
            {stats.students}
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Students
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center mb-4">
            <Settings className="w-6 h-6 text-[#1E3A8A]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.instructors}
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Instructors
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#F97316] bg-opacity-10 flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-[#F97316]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.totalSessions}
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Total sessions
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;