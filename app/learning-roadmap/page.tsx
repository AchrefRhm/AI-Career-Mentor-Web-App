'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { generateLearningRoadmap } from '@/lib/openai';
import { Loader2, BookOpen, Target, Clock, Award, TrendingUp, CheckCircle } from 'lucide-react';

export default function LearningRoadmap() {
  const [currentSkills, setCurrentSkills] = useState<string[]>([]);
  const [targetRole, setTargetRole] = useState('');
  const [timeframe, setTimeframe] = useState('');
  const [currentSkill, setCurrentSkill] = useState('');
  const [roadmap, setRoadmap] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const timeframes = ['3 months', '6 months', '1 year', '2 years'];
  const popularRoles = [
    'Software Engineer', 'Data Scientist', 'Product Manager', 'UX Designer',
    'DevOps Engineer', 'Machine Learning Engineer', 'Full Stack Developer',
    'Cybersecurity Specialist', 'Cloud Architect', 'Mobile Developer'
  ];

  const suggestedSkills = [
    'JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Git',
    'HTML/CSS', 'Java', 'AWS', 'Docker', 'Kubernetes', 'MongoDB',
    'TypeScript', 'Vue.js', 'Angular', 'Django', 'Flask', 'PostgreSQL',
    'Machine Learning', 'Data Analysis', 'Figma', 'Sketch', 'Adobe XD',
    'Project Management', 'Agile', 'Scrum', 'Leadership'
  ];

  const addSkill = () => {
    if (currentSkill.trim() && !currentSkills.includes(currentSkill.trim())) {
      setCurrentSkills([...currentSkills, currentSkill.trim()]);
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setCurrentSkills(currentSkills.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentSkills.length === 0 || !targetRole || !timeframe) return;

    setIsLoading(true);
    try {
      const result = await generateLearningRoadmap(currentSkills, targetRole, timeframe);
      setRoadmap(result);
    } catch (error) {
      console.error('Error generating roadmap:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const learningBenefits = [
    {
      icon: Target,
      title: 'Personalized Path',
      description: 'Tailored learning journey based on your current skills and goals',
      color: 'text-blue-500'
    },
    {
      icon: Clock,
      title: 'Time-Optimized',
      description: 'Efficient timeline with realistic milestones and deadlines',
      color: 'text-green-500'
    },
    {
      icon: Award,
      title: 'Industry-Relevant',
      description: 'Skills and certifications valued by top employers',
      color: 'text-purple-500'
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Direct path to your target role with measurable progress',
      color: 'text-orange-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full text-sm font-medium text-pink-800 mb-4">
            <BookOpen className="w-4 h-4 mr-2" />
            AI Learning Coach
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Build Your
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"> Learning Roadmap</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Create a personalized learning path to reach your career goals. Our AI analyzes your current skills 
            and designs an optimal roadmap with resources, milestones, and timelines.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {learningBenefits.map((benefit, index) => (
            <Card key={index} className="text-center hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <benefit.icon className={`h-8 w-8 ${benefit.color} mx-auto mb-3`} />
                <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Roadmap Generator Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">Create Your Roadmap</CardTitle>
              <CardDescription>
                Tell us about your current skills and career goals to generate a personalized learning path.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Current Skills */}
                <div>
                  <Label htmlFor="skills" className="text-base font-semibold">Current Skills</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="skills"
                      value={currentSkill}
                      onChange={(e) => setCurrentSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                      placeholder="Add a skill you already have"
                      className="flex-1"
                    />
                    <Button type="button" onClick={addSkill} variant="outline">
                      Add
                    </Button>
                  </div>
                  
                  {currentSkills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {currentSkills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="cursor-pointer hover:bg-red-100 hover:text-red-800"
                          onClick={() => removeSkill(skill)}
                        >
                          {skill} ×
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="mt-3">
                    <p className="text-sm text-gray-600 mb-2">Suggested skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedSkills.filter(skill => !currentSkills.includes(skill)).slice(0, 12).map((skill, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-pointer hover:bg-pink-50"
                          onClick={() => setCurrentSkills([...currentSkills, skill])}
                        >
                          {skill} +
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Target Role */}
                <div>
                  <Label htmlFor="targetRole" className="text-base font-semibold">Target Role</Label>
                  <Input
                    id="targetRole"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    placeholder="e.g. Senior Software Engineer"
                    className="mt-2"
                  />
                  
                  <div className="mt-3">
                    <p className="text-sm text-gray-600 mb-2">Popular roles:</p>
                    <div className="flex flex-wrap gap-2">
                      {popularRoles.slice(0, 6).map((role, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-pointer hover:bg-pink-50"
                          onClick={() => setTargetRole(role)}
                        >
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeframe */}
                <div>
                  <Label className="text-base font-semibold">Learning Timeframe</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {timeframes.map((time) => (
                      <Button
                        key={time}
                        type="button"
                        variant={timeframe === time ? "default" : "outline"}
                        onClick={() => setTimeframe(time)}
                        className="justify-start"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={currentSkills.length === 0 || !targetRole || !timeframe || isLoading}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Roadmap...
                    </>
                  ) : (
                    'Generate Learning Roadmap'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Roadmap Display */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                <Award className="mr-2 h-6 w-6 text-pink-500" />
                Your Learning Roadmap
              </CardTitle>
              <CardDescription>
                Personalized learning path to achieve your career goals.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {roadmap ? (
                <div className="prose max-w-none">
                  <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-lg">
                    <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                      {roadmap}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
                    <div className="text-center">
                      <CheckCircle className="h-6 w-6 text-green-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Structured Path</p>
                      <p className="text-xs text-gray-500">Step-by-step plan</p>
                    </div>
                    <div className="text-center">
                      <Clock className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Timeline</p>
                      <p className="text-xs text-gray-500">Realistic milestones</p>
                    </div>
                    <div className="text-center">
                      <BookOpen className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-900">Resources</p>
                      <p className="text-xs text-gray-500">Curated materials</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Start Learning?</h3>
                  <p className="text-gray-600 mb-6">
                    Complete the form to generate a personalized learning roadmap that will guide you 
                    from your current skills to your target role.
                  </p>
                  <div className="bg-pink-50 p-4 rounded-lg text-left">
                    <h4 className="font-medium text-pink-900 mb-2">Your roadmap will include:</h4>
                    <ul className="text-sm text-pink-800 space-y-1">
                      <li>• Skill gaps analysis and priorities</li>
                      <li>• Learning resources and courses</li>
                      <li>• Project ideas for practice</li>
                      <li>• Certification recommendations</li>
                      <li>• Timeline with milestones</li>
                      <li>• Industry insights and trends</li>
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}