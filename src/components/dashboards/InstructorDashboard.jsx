import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, TrendingUp, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const InstructorDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('2master_users') || '[]');
    const students = users.filter(u => u.role === 'student');
    const sessions = JSON.parse(localStorage.getItem('2master_sessions') || '[]');

    setStats({
      totalStudents: students.length,
      activeSessions: sessions.length,
      avgProgress: 78,
      recentStudents: students.slice(0, 5).map(s => ({
        ...s,
        lastSession: new Date().toLocaleDateString(),
        progress: Math.floor(Math.random() * 30) + 60
      }))
    });
  }, []);

  const handleExportCSV = () => {
    toast({
      title: "CSV Export",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  if (!stats) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Instructor Dashboard
          </h1>
          <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Manage your students and track their progress
          </p>
        </div>
        <Button onClick={handleExportCSV} className="bg-[#1E3A8A] hover:bg-[#1E40AF] rounded-full">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-[#1E3A8A]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.totalStudents}
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Total students
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#F97316] bg-opacity-10 flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-[#F97316]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.activeSessions}
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Active sessions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="w-12 h-12 rounded-full bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-[#1E3A8A]" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {stats.avgProgress}%
          </h3>
          <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Average progress
          </p>
        </motion.div>
      </div>

      {/* Recent Students */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Recent Students
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Session
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progress
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {stats.recentStudents.map((student, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                        <div className="text-sm text-gray-500">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {student.lastSession}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2 mr-2" style={{ width: '100px' }}>
                        <div
                          className="bg-[#1E3A8A] h-2 rounded-full"
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-700">{student.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default InstructorDashboard;