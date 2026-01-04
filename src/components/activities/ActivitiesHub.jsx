import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Flame, Star, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const ActivitiesHub = () => {
  const activities = [
    {
      id: 1,
      title: "Pronunciation Drills",
      description: "Practice difficult sounds and improve your accent",
      icon: "🎤",
      xp: 50,
      color: "#1E3A8A"
    },
    {
      id: 2,
      title: "Vocabulary Builder",
      description: "Learn new words through interactive flashcards",
      icon: "📚",
      xp: 30,
      color: "#F97316"
    },
    {
      id: 3,
      title: "Grammar Challenge",
      description: "Test your grammar knowledge with timed quizzes",
      icon: "✍️",
      xp: 40,
      color: "#10B981"
    },
    {
      id: 4,
      title: "Conversation Practice",
      description: "Engage in simulated conversations with AI",
      icon: "💬",
      xp: 60,
      color: "#8B5CF6"
    }
  ];

  const handleActivityClick = (activity) => {
    toast({
      title: activity.title,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Activities
        </h1>
        <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
          Boost your learning with fun and engaging exercises
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
              <Flame className="w-6 h-6 text-[#F97316]" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-gray-900">7</p>
              <p className="text-sm text-gray-600">Day Streak</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-gray-900">2,450</p>
              <p className="text-sm text-gray-600">Total XP</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-gray-900">12</p>
              <p className="text-sm text-gray-600">Badges Earned</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">{activity.icon}</div>
              <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-yellow-600" />
                <span className="text-sm font-semibold text-yellow-700">+{activity.xp} XP</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {activity.title}
            </h3>
            <p className="text-gray-600 mb-4" style={{ fontFamily: 'Raleway, sans-serif' }}>
              {activity.description}
            </p>
            <Button
              onClick={() => handleActivityClick(activity)}
              className="w-full rounded-full"
              style={{ backgroundColor: activity.color }}
            >
              <Gamepad2 className="w-4 h-4 mr-2" />
              Start Activity
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ActivitiesHub;