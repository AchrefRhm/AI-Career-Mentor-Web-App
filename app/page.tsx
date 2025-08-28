'use client';

import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Brain, 
  FileText, 
  MessageSquare, 
  Target, 
  BookOpen, 
  TrendingUp,
  Users,
  Award,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: Target,
      title: 'Career Path Recommendations',
      description: 'AI-powered career suggestions based on your unique skills, interests, and goals.',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: FileText,
      title: 'Resume Analysis',
      description: 'Get detailed feedback and improvement suggestions for your resume.',
      gradient: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: MessageSquare,
      title: 'Mock Interview Practice',
      description: 'Practice interviews with AI-generated questions and personalized feedback.',
      gradient: 'from-violet-500 to-violet-600'
    },
    {
      icon: TrendingUp,
      title: 'Job Application Tracker',
      description: 'Organize and track your job applications with detailed analytics.',
      gradient: 'from-orange-500 to-orange-600'
    },
    {
      icon: BookOpen,
      title: 'Learning Roadmap',
      description: 'Personalized learning paths to develop skills for your target career.',
      gradient: 'from-pink-500 to-pink-600'
    },
    {
      icon: Brain,
      title: 'AI-Powered Insights',
      description: 'Advanced AI analysis for smarter career decisions and growth strategies.',
      gradient: 'from-indigo-500 to-indigo-600'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      content: 'AI Career Mentor helped me transition from marketing to tech. The learning roadmap was incredibly detailed and actionable.',
      avatar: '👩‍💻'
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager',
      content: 'The resume analysis feature gave me insights I never considered. Landed my dream job within 2 months!',
      avatar: '👨‍💼'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Data Scientist',
      content: 'Mock interview practice with AI feedback boosted my confidence and improved my performance significantly.',
      avatar: '👩‍🔬'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Career Recommendations Generated' },
    { number: '5K+', label: 'Resumes Analyzed' },
    { number: '15K+', label: 'Mock Interviews Conducted' },
    { number: '95%', label: 'User Success Rate' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50">
      <Header />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full text-sm font-medium text-blue-800 mb-8">
            <Award className="w-4 h-4 mr-2" />
            AI-Powered Career Development Platform
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Your AI-Powered
            <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-emerald-600 bg-clip-text text-transparent block">
              Career Mentor
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Accelerate your career with personalized AI guidance. Get recommendations, analyze your resume, 
            practice interviews, track applications, and build learning roadmaps—all in one place.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" className="px-8 py-4 text-lg font-semibold rounded-xl border-2 hover:bg-gray-50">
                Explore Features
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent"> Succeed</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform combines the power of AI with proven career development strategies 
            to accelerate your professional growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white">
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gradient-to-r from-blue-600 to-violet-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Join thousands of professionals who have accelerated their careers with AI Career Mentor.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="text-3xl mr-3">{testimonial.avatar}</div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-blue-100 text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-blue-50 leading-relaxed">{testimonial.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-0 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-violet-600/20"></div>
          <CardContent className="relative z-10 text-center py-16 px-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Career?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who are already using AI to accelerate their career growth.
            </p>
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                Get Started Free Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="bg-gradient-to-r from-blue-600 to-violet-600 p-2 rounded-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">AI Career Mentor</span>
            </div>
            <p className="text-gray-400 text-center md:text-right">
              © 2025 AI Career Mentor. Empowering careers with artificial intelligence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}