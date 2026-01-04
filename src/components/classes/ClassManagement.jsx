import React from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const ClassManagement = () => {
  const classes = [
    {
      id: 1,
      name: "Advanced English B2",
      students: 24,
      schedule: "Mon, Wed, Fri - 10:00 AM",
      nextSession: "2025-11-27"
    },
    {
      id: 2,
      name: "Business English C1",
      students: 18,
      schedule: "Tue, Thu - 2:00 PM",
      nextSession: "2025-11-26"
    },
    {
      id: 3,
      name: "IELTS Preparation",
      students: 30,
      schedule: "Daily - 6:00 PM",
      nextSession: "2025-11-26"
    }
  ];

  const handleCreateClass = () => {
    toast({
      title: "Create Class",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleClassClick = (classItem) => {
    toast({
      title: classItem.name,
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Class Management
          </h1>
          <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Manage your classes and track student progress
          </p>
        </div>
        <Button
          onClick={handleCreateClass}
          className="bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Class
        </Button>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((classItem, index) => (
          <motion.div
            key={classItem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleClassClick(classItem)}
            className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {classItem.name}
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="w-4 h-4" />
                <span className="text-sm">{classItem.students} students enrolled</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{classItem.schedule}</span>
              </div>
              
              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500">Next session</p>
                <p className="text-sm font-medium text-gray-900">{classItem.nextSession}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ClassManagement;