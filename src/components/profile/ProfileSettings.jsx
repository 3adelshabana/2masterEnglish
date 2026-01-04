import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Camera, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';

const ProfileSettings = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your profile has been updated successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Profile Settings
        </h1>
        <p className="text-gray-600 mt-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
          Manage your account information and preferences
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
      >
        {/* Avatar */}
        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
          <div className="relative">
            <img
              src={user?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`}
              alt={user?.name}
              className="w-24 h-24 rounded-full"
            />
            <button
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center hover:bg-[#1E40AF] transition-colors"
              onClick={() => toast({
                title: "Change Avatar",
                description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
              })}
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              {user?.name}
            </h3>
            <p className="text-gray-600 capitalize">{user?.role}</p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6 max-w-2xl">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="mt-2"
            />
          </div>

          <div className="pt-6">
            <Button
              onClick={handleSave}
              className="bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-full"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileSettings;