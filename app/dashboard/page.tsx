'use client';

import Header from '@/components/Header';
import FeatureCard from '@/components/Dashboard/FeatureCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Target, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  BookOpen, 
  Brain,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function Dashboard() {
  const features = [
    {
      title: 'Career Recommendations',
      description: 'Discover AI-powered career paths tailored to your skills and interests.',
      icon: Target,
      href: '/career-recommendations',
      gradient: 'from-blue-500 to-blue-600',
      stats: '3'
    },
    {
      title: 'Resume Analysis',
      description: 'Get detailed feedback and suggestions to improve your resume.',
      icon: FileText,
      href: '/resume-analysis',
      gradient: 'from-emerald-500 to-emerald-600',
      stats: '2'
    },
    {
      title: 'Interview Practice',
      description: 'Practice mock interviews with AI-generated questions and feedback.',
      icon: MessageSquare,
      href: '/interview-practice',
      gradient: 'from-violet-500 to-violet-600',
      stats: '5'
    },
    {
      title: 'Job Tracker',
      description: 'Organize and track your job applications with detailed analytics.',
      icon: TrendingUp,
      href: '/job-tracker',
      gradient: 'from-orange-500 to-orange-600',
      stats: '12'
    },
    {
      title: 'Learning Roadmap',
      description: 'Build personalized learning paths for your career development.',
      icon: BookOpen,
      href: '/learning-roadmap',
      gradient: 'from-pink-500 to-pink-600',
      stats: '1'
    },
    {
      title: 'AI Insights',
      description: 'Access advanced AI-powered career insights and recommendations.',
      icon: Brain,
      href: '/insights',
      gradient: 'from-indigo-500 to-indigo-600',
      stats: '8'
    }
  ];

  const recentActivity = [
    {
      action: 'Completed mock interview for Software Engineer position',
      time: '2 hours ago',
      icon: CheckCircle,
      iconColor: 'text-green-500'
    },
    {
      action: 'Applied to Frontend Developer at TechCorp',
      time: '1 day ago',
      icon: TrendingUp,
      iconColor: 'text-blue-500'
    },
    {
      action: 'Updated resume based on AI suggestions',
      time: '2 days ago',
      icon: FileText,
      iconColor: 'text-emerald-500'
    },
    {
      action: 'Started React.js learning path',
      time: '3 days ago',
      icon: BookOpen,
      iconColor: 'text-pink-500'
    }
  ];

  const upcomingTasks = [
    {
      task: 'Follow up on Google application',
      due: 'Today',
      priority: 'High',
      icon: AlertCircle,
      iconColor: 'text-red-500'
    },
    {
      task: 'Complete JavaScript assessment',
      due: 'Tomorrow',
      priority: 'Medium',
      icon: Clock,
      iconColor: 'text-yellow-500'
    },
    {
      task: 'Practice system design questions',
      due: 'This week',
      priority: 'Low',
      icon: Calendar,
      iconColor: 'text-blue-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-lg text-gray-600">
            Here's your career development dashboard. Let's continue building your future!
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Active Applications</p>
                  <p className="text-3xl font-bold">12</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">Interviews Done</p>
                  <p className="text-3xl font-bold">8</p>
                </div>
                <MessageSquare className="h-8 w-8 text-emerald-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-violet-500 to-violet-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-violet-100 text-sm font-medium">Skills Learning</p>
                  <p className="text-3xl font-bold">5</p>
                </div>
                <BookOpen className="h-8 w-8 text-violet-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Success Rate</p>
                  <p className="text-3xl font-bold">85%</p>
                </div>
                <Target className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Features Grid */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Career Development Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <FeatureCard key={index} {...feature} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <activity.icon className={`h-5 w-5 mt-0.5 ${activity.iconColor}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Upcoming Tasks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingTasks.map((task, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <task.icon className={`h-5 w-5 mt-0.5 ${task.iconColor}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{task.task}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-xs text-gray-500">{task.due}</p>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          task.priority === 'High' 
                            ? 'bg-red-100 text-red-800' 
                            : task.priority === 'Medium' 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}