import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, Target, Users, Award, ChevronRight, Mic, Headphones, BookOpen, PenTool } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>2MasterEnglish Academy - Master English. Master Your Future.</title>
        <meta name="description" content="Comprehensive English learning platform with speaking, listening, reading, and writing practice. AI-powered scoring and personalized feedback." />
      </Helmet>

      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-[#1E3A8A]" />
            <span className="text-xl font-semibold text-[#1E3A8A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              2MasterEnglish Academy
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-700 hover:text-[#1E3A8A] transition-colors">Features</a>
            <a href="#benefits" className="text-gray-700 hover:text-[#1E3A8A] transition-colors">Benefits</a>
            <a href="#testimonials" className="text-gray-700 hover:text-[#1E3A8A] transition-colors">Testimonials</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/signin">
              <Button variant="ghost" className="text-[#1E3A8A] hover:bg-blue-50">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1E3A8A] to-[#1E40AF] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-semibold mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Master English.<br />Master Your Future.
              </h1>
              <p className="text-xl mb-8 text-blue-100" style={{ fontFamily: 'Raleway, sans-serif' }}>
                Comprehensive AI-powered learning platform for speaking, listening, reading, and writing skills.
              </p>
              <div className="flex gap-4">
                <Link to="/signup">
                  <Button size="lg" className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full">
                    Start Learning Free
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img alt="Students learning English online" className="rounded-lg shadow-2xl w-full" src="https://images.unsplash.com/photo-1576870397449-6ef1af18beb4" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Complete English Learning Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Everything you need to master all four essential English skills
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Mic,
                title: 'Speaking Practice',
                description: 'AI-powered speech analysis with real-time feedback and pronunciation scoring',
                color: '#1E3A8A'
              },
              {
                icon: Headphones,
                title: 'Listening Sessions',
                description: 'Interactive audio sessions with comprehension quizzes and tracking',
                color: '#F97316'
              },
              {
                icon: BookOpen,
                title: 'Reading Exercises',
                description: 'Timed passages with comprehension tasks and vocabulary building',
                color: '#1E3A8A'
              },
              {
                icon: PenTool,
                title: 'Writing Tasks',
                description: 'Guided prompts with instructor feedback and progress tracking',
                color: '#F97316'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${feature.color}15` }}>
                  <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-gray-600" style={{ fontFamily: 'Raleway, sans-serif' }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: Target,
                title: 'Personalized Learning',
                description: 'Adaptive curriculum tailored to your skill level and goals'
              },
              {
                icon: Users,
                title: 'Expert Instructors',
                description: 'Learn from certified teachers with real-time feedback'
              },
              {
                icon: Award,
                title: 'Track Progress',
                description: 'Detailed analytics and CEFR band progression tracking'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#1E3A8A] bg-opacity-10 flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-[#1E3A8A]" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {benefit.title}
                </h3>
                <p className="text-gray-600" style={{ fontFamily: 'Raleway, sans-serif' }}>
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              What Our Students Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Maria Garcia',
                role: 'Student',
                text: 'The speaking practice with AI feedback helped me improve my pronunciation tremendously. I went from B1 to B2 in just 3 months!',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria'
              },
              {
                name: 'John Chen',
                role: 'Student',
                text: 'The listening sessions are perfectly structured. The comprehension quizzes really test my understanding and help me improve.',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
              },
              {
                name: 'Sarah Johnson',
                role: 'Instructor',
                text: 'As an instructor, the analytics dashboard is invaluable. I can track each student\'s progress and provide targeted support.',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-lg"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <div className="font-semibold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-700" style={{ fontFamily: 'Raleway, sans-serif' }}>
                  "{testimonial.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#1E3A8A] to-[#1E40AF] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-semibold mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Ready to Master English?
          </h2>
          <p className="text-xl mb-8 text-blue-100" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Join thousands of students improving their English skills every day
          </p>
          <Link to="/signup">
            <Button size="lg" className="bg-[#F97316] hover:bg-[#EA580C] text-white rounded-full">
              Start Your Journey Today
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-6 h-6" />
                <span className="font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  2MasterEnglish Academy
                </span>
              </div>
              <p className="text-gray-400 text-sm" style={{ fontFamily: 'Raleway, sans-serif' }}>
                Master English. Master Your Future.
              </p>
            </div>
            <div>
              <span className="font-semibold block mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>Product</span>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <span>Features</span>
                <span>Pricing</span>
                <span>Testimonials</span>
              </div>
            </div>
            <div>
              <span className="font-semibold block mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>Company</span>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <span>About Us</span>
                <span>Careers</span>
                <span>Contact</span>
              </div>
            </div>
            <div>
              <span className="font-semibold block mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>Legal</span>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
                <span>Cookie Policy</span>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 2MasterEnglish Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;