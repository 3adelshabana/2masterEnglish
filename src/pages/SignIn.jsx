import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/components/ui/use-toast';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = signIn(email, password);
    
    if (result.success) {
      toast({
        title: "Welcome back!",
        description: "You have successfully signed in.",
      });
      navigate('/dashboard');
    } else {
      toast({
        title: "Sign in failed",
        description: result.error,
        variant: "destructive",
      });
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E3A8A] to-[#1E40AF] flex items-center justify-center p-4">
      <Helmet>
        <title>Sign In - 2MasterEnglish Academy</title>
        <meta name="description" content="Sign in to your 2MasterEnglish Academy account to continue learning." />
      </Helmet>

      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <div className="flex items-center justify-center gap-2 mb-8">
            <GraduationCap className="w-8 h-8 text-[#1E3A8A]" />
            <span className="text-2xl font-semibold text-[#1E3A8A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              2MasterEnglish
            </span>
          </div>

          <h1 className="text-2xl font-semibold text-gray-900 mb-2 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Welcome Back
          </h1>
          <p className="text-gray-600 text-center mb-8" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Sign in to continue your learning journey
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-gray-700">Email</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="pl-10 rounded-full"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-700">Password</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 rounded-full"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-full"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#F97316] hover:text-[#EA580C] font-medium">
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700 font-medium mb-2">Demo Accounts:</p>
            <div className="text-xs text-gray-600 space-y-1">
              <p>Student: student@demo.com / demo123</p>
              <p>Instructor: instructor@demo.com / demo123</p>
              <p>Admin: admin@demo.com / demo123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;