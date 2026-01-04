import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { GraduationCap, LayoutDashboard, Mic, Headphones, BookOpen, PenTool, Target, Users, Settings, LogOut, Menu, X, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DashboardLayout = ({ children }) => {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['student', 'instructor', 'admin'] },
    { name: 'Speaking', href: '/speaking', icon: Mic, roles: ['student', 'instructor', 'admin'] },
    { name: 'Listening', href: '/listening', icon: Headphones, roles: ['student', 'instructor', 'admin'] },
    { name: 'Reading', href: '/reading', icon: BookOpen, roles: ['student', 'instructor', 'admin'] },
    { name: 'Writing', href: '/writing', icon: PenTool, roles: ['student', 'instructor', 'admin'] },
    { name: 'Activities', href: '/activities', icon: Target, roles: ['student', 'instructor', 'admin'] },
    { name: 'Classes', href: '/classes', icon: Users, roles: ['instructor', 'admin'] },
    { name: 'Admin', href: '/admin', icon: Shield, roles: ['admin'] },
  ];

  const filteredNav = navigation.filter(item => item.roles.includes(user?.role));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-2 p-6 border-b border-gray-200">
            <GraduationCap className="w-8 h-8 text-[#1E3A8A]" />
            <span className="text-lg font-semibold text-[#1E3A8A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              2MasterEnglish
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {filteredNav.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span style={{ fontFamily: 'Raleway, sans-serif' }}>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <img
                src={user?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`}
                alt={user?.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
            </div>
            <div className="space-y-1">
              <Link to="/profile" onClick={() => setSidebarOpen(false)}>
                <Button variant="ghost" className="w-full justify-start gap-2 text-gray-700">
                  <Settings className="w-4 h-4" />
                  <span style={{ fontFamily: 'Raleway, sans-serif' }}>Settings</span>
                </Button>
              </Link>
              <Button
                variant="ghost"
                onClick={handleSignOut}
                className="w-full justify-start gap-2 text-gray-700 hover:text-red-600"
              >
                <LogOut className="w-4 h-4" />
                <span style={{ fontFamily: 'Raleway, sans-serif' }}>Sign Out</span>
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Mobile header */}
        <header className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-700 hover:text-gray-900"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-[#1E3A8A]" />
              <span className="font-semibold text-[#1E3A8A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                2MasterEnglish
              </span>
            </div>
            <div className="w-6" />
          </div>
        </header>

        {/* Page content */}
        <main className="p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;